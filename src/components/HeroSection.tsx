import { Building2, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent mb-8 text-sm font-medium animate-fade-up">
          <Sparkles className="w-4 h-4" />
          AI-Powered Listing Descriptions
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-foreground leading-[1.1] mb-6 animate-fade-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
          Craft Stunning<br />
          <span className="italic text-accent">Listing Descriptions</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 font-body animate-fade-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          Enter your property details. Get a polished, MLS-ready description in seconds — powered by AI, crafted for closings.
        </p>
        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-accent" />
            <span>MLS-Optimized</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <span>Professional Tone</span>
          <div className="w-px h-4 bg-border" />
          <span>Instant Results</span>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
