import { useEffect } from "react";

interface AdSenseBannerProps {
  adSlot?: string;
  adFormat?: "auto" | "rectangle" | "horizontal" | "vertical";
  adLayoutKey?: string;
  className?: string;
  style?: React.CSSProperties;
  "data-testid"?: string;
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default function AdSenseBanner({
  adSlot = "1234567890", // Placeholder - replace with actual AdSense slot
  adFormat = "auto",
  adLayoutKey,
  className = "",
  style = {},
  "data-testid": testId = "adsense-banner",
}: AdSenseBannerProps) {
  useEffect(() => {
    try {
      // Initialize AdSense if not already done
      if (typeof window !== "undefined") {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (error) {
      console.error("AdSense error:", error);
    }
  }, []);

  return (
    <div 
      className={`adsense-container ${className}`} 
      style={style}
      data-testid={testId}
    >
      <ins
        className="adsbygoogle"
        style={{
          display: "block",
          textAlign: "center",
          ...style
        }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // Placeholder - replace with actual AdSense client ID
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-ad-layout-key={adLayoutKey}
        data-full-width-responsive="true"
      />
    </div>
  );
}

// Different banner types for easy usage
export function AdSenseLandingBanner() {
  return (
    <AdSenseBanner
      adSlot="1111111111"
      adFormat="horizontal"
      className="my-8 max-w-4xl mx-auto"
      style={{ minHeight: "90px" }}
      data-testid="landing-banner"
    />
  );
}

export function AdSenseResultsBanner() {
  return (
    <AdSenseBanner
      adSlot="2222222222"
      adFormat="rectangle"
      className="my-6 mx-auto"
      style={{ minHeight: "250px", maxWidth: "300px" }}
      data-testid="results-banner"
    />
  );
}

export function AdSenseFooterBanner() {
  return (
    <AdSenseBanner
      adSlot="3333333333"
      adFormat="horizontal"
      className="w-full"
      style={{ minHeight: "60px" }}
      data-testid="footer-banner"
    />
  );
}

// AdSense Script Component (add to head)
export function AdSenseScript() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX";
      script.crossOrigin = "anonymous";
      
      // Only add if not already present
      if (!document.querySelector(`script[src="${script.src}"]`)) {
        document.head.appendChild(script);
      }
    }
  }, []);

  return null;
}