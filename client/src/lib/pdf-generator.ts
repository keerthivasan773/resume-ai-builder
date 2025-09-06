import { jsPDF } from 'jspdf';

export async function generatePDF(content: string, filename: string = 'document'): Promise<void> {
  try {
    const doc = new jsPDF();
    
    // Set font and size
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    
    // Split content into lines that fit the page width
    const pageWidth = doc.internal.pageSize.width;
    const margins = 20;
    const maxLineWidth = pageWidth - (margins * 2);
    
    const lines = doc.splitTextToSize(content, maxLineWidth);
    
    let y = 20; // Starting y position
    const lineHeight = 5;
    const pageHeight = doc.internal.pageSize.height;
    
    lines.forEach((line: string) => {
      // Check if we need a new page
      if (y > pageHeight - 20) {
        doc.addPage();
        y = 20;
      }
      
      doc.text(line, margins, y);
      y += lineHeight;
    });
    
    // Save the PDF
    doc.save(`${filename}.pdf`);
    
  } catch (error) {
    console.error('PDF generation error:', error);
    throw new Error('Failed to generate PDF');
  }
}

export async function generateResumeWithTemplate(
  content: string,
  templateId: string = 'modern-professional'
): Promise<void> {
  try {
    const doc = new jsPDF();
    
    // Different styling based on template
    switch (templateId) {
      case 'modern-professional':
        await generateModernTemplate(doc, content);
        break;
      case 'creative-designer':
        await generateCreativeTemplate(doc, content);
        break;
      default:
        await generateBasicTemplate(doc, content);
    }
    
    doc.save('resume.pdf');
    
  } catch (error) {
    console.error('Template PDF generation error:', error);
    throw new Error('Failed to generate PDF with template');
  }
}

async function generateModernTemplate(doc: jsPDF, content: string): Promise<void> {
  // Modern template with blue header
  doc.setFillColor(51, 122, 183);
  doc.rect(0, 0, doc.internal.pageSize.width, 40, 'F');
  
  // White text for header
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  
  // Parse content to extract name (first line typically)
  const lines = content.split('\n');
  const name = lines[0] || 'Professional Resume';
  doc.text(name, 20, 25);
  
  // Reset text color for body
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  
  // Add body content
  const bodyLines = doc.splitTextToSize(content, doc.internal.pageSize.width - 40);
  let y = 60;
  
  bodyLines.forEach((line: string) => {
    if (y > doc.internal.pageSize.height - 20) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, 20, y);
    y += 5;
  });
}

async function generateCreativeTemplate(doc: jsPDF, content: string): Promise<void> {
  // Creative template with colorful accents
  doc.setFillColor(255, 107, 107);
  doc.rect(0, 0, 60, doc.internal.pageSize.height, 'F');
  
  // Content area
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  
  const bodyLines = doc.splitTextToSize(content, doc.internal.pageSize.width - 100);
  let y = 20;
  
  bodyLines.forEach((line: string) => {
    if (y > doc.internal.pageSize.height - 20) {
      doc.addPage();
      doc.setFillColor(255, 107, 107);
      doc.rect(0, 0, 60, doc.internal.pageSize.height, 'F');
      y = 20;
    }
    doc.text(line, 70, y);
    y += 5;
  });
}

async function generateBasicTemplate(doc: jsPDF, content: string): Promise<void> {
  // Basic black and white template
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  
  const lines = doc.splitTextToSize(content, doc.internal.pageSize.width - 40);
  let y = 20;
  
  lines.forEach((line: string) => {
    if (y > doc.internal.pageSize.height - 20) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, 20, y);
    y += 5;
  });
}
