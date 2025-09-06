import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { resumeFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Resume Generation Endpoint
  app.post("/api/generate-resume", async (req, res) => {
    try {
      const formData = resumeFormSchema.parse(req.body);
      
      // Get Hugging Face API key from environment
      const hfApiKey = process.env.HUGGINGFACE_API_KEY || process.env.HF_API_KEY || process.env.HF_TOKEN;
      
      if (!hfApiKey) {
        return res.status(500).json({ 
          message: "Hugging Face API key not configured. Please set HUGGINGFACE_API_KEY environment variable." 
        });
      }

      // Prepare AI prompt
      const prompt = `Generate a professional resume and cover letter with the following details:
Name: ${formData.fullName}
Job Title: ${formData.jobTitle}
Skills: ${formData.skills}
Experience: ${formData.workExperience}
Education: ${formData.education}

Please format the output as JSON with two fields:
1. "resume" - A well-structured professional resume
2. "coverLetter" - A compelling cover letter

Make the content ATS-friendly and professionally written.`;

      // Call Hugging Face Inference API
      const hfResponse = await fetch('https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${hfApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 1500,
            temperature: 0.7,
            top_p: 0.9,
            do_sample: true,
          }
        })
      });

      if (!hfResponse.ok) {
        throw new Error(`Hugging Face API error: ${hfResponse.status} ${hfResponse.statusText}`);
      }

      const hfData = await hfResponse.json();
      
      // Process the AI response
      let generatedText = "";
      if (Array.isArray(hfData) && hfData[0]?.generated_text) {
        generatedText = hfData[0].generated_text;
      } else if (hfData.generated_text) {
        generatedText = hfData.generated_text;
      } else {
        throw new Error("Unexpected response format from Hugging Face API");
      }

      // Try to parse JSON from AI response, fallback to text processing
      let resumeContent, coverLetterContent;
      try {
        const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          resumeContent = parsed.resume;
          coverLetterContent = parsed.coverLetter;
        }
      } catch (parseError) {
        // Fallback: split content based on keywords
        const sections = generatedText.split(/(?:COVER LETTER|Cover Letter)/i);
        resumeContent = sections[0]?.trim() || generatedText;
        coverLetterContent = sections[1]?.trim() || `Dear Hiring Manager,

I am writing to express my strong interest in the ${formData.jobTitle} position. With expertise in ${formData.skills.split(',').slice(0, 3).join(', ')}, I am excited about the opportunity to contribute to your team.

${formData.workExperience.split('.')[0]}. This experience has equipped me with valuable skills that align perfectly with your requirements.

I would welcome the opportunity to discuss how my background and passion can contribute to your organization's success.

Sincerely,
${formData.fullName}`;
      }

      const generatedContent = {
        resume: resumeContent,
        coverLetter: coverLetterContent,
        generatedAt: new Date().toISOString(),
      };

      res.json({
        success: true,
        data: generatedContent
      });

    } catch (error) {
      console.error("Resume generation error:", error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid form data", 
          errors: error.errors 
        });
      }

      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to generate resume. Please try again." 
      });
    }
  });

  // Templates endpoint
  app.get("/api/templates", async (req, res) => {
    try {
      const templates = await storage.getTemplates();
      res.json(templates);
    } catch (error) {
      console.error("Error fetching templates:", error);
      res.status(500).json({ message: "Failed to fetch templates" });
    }
  });

  // Get specific template
  app.get("/api/templates/:id", async (req, res) => {
    try {
      const template = await storage.getTemplate(req.params.id);
      if (!template) {
        return res.status(404).json({ message: "Template not found" });
      }
      res.json(template);
    } catch (error) {
      console.error("Error fetching template:", error);
      res.status(500).json({ message: "Failed to fetch template" });
    }
  });

  // Save resume endpoint
  app.post("/api/resumes", async (req, res) => {
    try {
      const resumeData = req.body;
      
      // In a real app, you'd get userId from authentication
      const userId = "demo-user-id";
      
      const resume = await storage.createResume({
        ...resumeData,
        userId,
      });

      res.json(resume);
    } catch (error) {
      console.error("Error saving resume:", error);
      res.status(500).json({ message: "Failed to save resume" });
    }
  });

  // Stripe payment endpoints
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      // Check if Stripe is configured
      if (!process.env.STRIPE_SECRET_KEY) {
        return res.status(501).json({ 
          message: "Payment system not configured. Please set STRIPE_SECRET_KEY environment variable." 
        });
      }

      const Stripe = require('stripe');
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

      const { plan, amount } = req.body;

      // Create payment intent
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: 'usd',
        metadata: {
          plan: plan || 'single-template'
        }
      });

      res.json({
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id
      });

    } catch (error) {
      console.error("Stripe payment intent error:", error);
      res.status(500).json({ 
        message: "Failed to create payment intent. Please try again." 
      });
    }
  });

  app.post("/api/create-subscription", async (req, res) => {
    try {
      // Check if Stripe is configured
      if (!process.env.STRIPE_SECRET_KEY) {
        return res.status(501).json({ 
          message: "Subscription system not configured. Please set STRIPE_SECRET_KEY environment variable." 
        });
      }

      const Stripe = require('stripe');
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

      const { email, name } = req.body;

      // Create customer
      const customer = await stripe.customers.create({
        email: email,
        name: name
      });

      // Create subscription (requires a price ID to be configured)
      const priceId = process.env.STRIPE_PRICE_ID || 'price_1234567890'; // This should be set in environment

      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{ price: priceId }],
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent']
      });

      res.json({
        subscriptionId: subscription.id,
        clientSecret: subscription.latest_invoice.payment_intent.client_secret
      });

    } catch (error) {
      console.error("Stripe subscription error:", error);
      res.status(500).json({ 
        message: "Failed to create subscription. Please try again." 
      });
    }
  });

  // Webhook endpoint for Stripe events
  app.post("/api/webhooks/stripe", async (req, res) => {
    try {
      if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
        return res.status(501).json({ message: "Stripe not configured" });
      }

      const Stripe = require('stripe');
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

      const sig = req.headers['stripe-signature'];
      let event;

      try {
        event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
      } catch (err: any) {
        console.error('Webhook signature verification failed:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
      }

      // Handle different event types
      switch (event.type) {
        case 'payment_intent.succeeded':
          const paymentIntent = event.data.object;
          console.log('Payment succeeded:', paymentIntent.id);
          // Here you would update user's premium status in your database
          break;
        
        case 'customer.subscription.created':
        case 'customer.subscription.updated':
          const subscription = event.data.object;
          console.log('Subscription event:', subscription.id, subscription.status);
          // Update user's subscription status
          break;
        
        case 'customer.subscription.deleted':
          const deletedSubscription = event.data.object;
          console.log('Subscription cancelled:', deletedSubscription.id);
          // Remove user's premium access
          break;
        
        default:
          console.log(`Unhandled event type ${event.type}`);
      }

      res.json({ received: true });
    } catch (error) {
      console.error("Webhook error:", error);
      res.status(500).json({ message: "Webhook processing failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
