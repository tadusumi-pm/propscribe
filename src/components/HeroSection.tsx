import { Building2, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <header className="relative overflow-hidden" style={{ backgroundColor: 'hsl(144, 33%, 26%)' }}>
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/90 mb-8 text-sm font-medium animate-fade-up">
          <Sparkles className="w-4 h-4" />
          AI-Powered Listing Descriptions
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-[1.1] mb-6 animate-fade-up" style={{ animationDelay: '0.1s', animationFillMode: 'both', color: '#ffffff' }}>
          Craft Stunning<br />
          <span className="italic" style={{ color: '#C9963B' }}>Listing Descriptions</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 font-body animate-fade-up" style={{ animationDelay: '0.2s', animationFillMode: 'both', color: 'hsl(144, 26%, 88%)' }}>
          The fastest way to write listings that sell. Enter your property details and get a polished, MLS-ready description in seconds.
        </p>
        <div className="flex items-center justify-center gap-6 text-sm animate-fade-up" style={{ animationDelay: '0.3s', animationFillMode: 'both', color: 'hsl(144, 26%, 80%)' }}>
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4" style={{ color: '#C9963B' }} />
            <span>MLS-Optimized</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <span>Professional Tone</span>
          <div className="w-px h-4 bg-white/20" />
          <span>Instant Results</span>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
