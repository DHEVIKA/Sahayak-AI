import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero flex items-center overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Education</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-foreground">Empower Your</span>
                <br />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Teaching Journey
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Generate AI-powered lesson plans instantly across grades and languages. 
                Perfect for rural classrooms with offline capability and regional language support.
              </p>
            </div>

            {/* User testimonial */}
            <div className="flex items-center space-x-3 bg-white/50 backdrop-blur-sm rounded-lg p-4 border border-primary/10">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Join 10,000+ Teachers</p>
                <p className="text-xs text-muted-foreground">Who trust Sahayak AI for lesson planning</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center space-x-4">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-elegant">
                Start Creating Lessons
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="backdrop-blur-sm bg-white/50">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">500K+</p>
                <p className="text-sm text-muted-foreground">Lessons Created</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Languages</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Offline Ready</p>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Grid */}
          <div className="grid grid-cols-2 gap-4 animate-slide-up" style={{animationDelay: '0.3s'}}>
            <div className="bg-education-green/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-education-green rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-xl">📚</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">AI Lesson Plans</h3>
              <p className="text-sm text-muted-foreground">Generate structured lessons instantly by grade & topic</p>
            </div>

            <div className="bg-education-orange/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300 mt-8">
              <div className="w-12 h-12 bg-education-orange rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-xl">🌐</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Multi-Language</h3>
              <p className="text-sm text-muted-foreground">Hindi, Tamil & other regional languages</p>
            </div>

            <div className="bg-education-blue/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300 -mt-4">
              <div className="w-12 h-12 bg-education-blue rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-xl">📴</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Offline Ready</h3>
              <p className="text-sm text-muted-foreground">Works without internet - perfect for rural areas</p>
            </div>

            <div className="bg-education-purple/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300 mt-4">
              <div className="w-12 h-12 bg-education-purple rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-xl">🎯</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Personalized</h3>
              <p className="text-sm text-muted-foreground">Grade-specific content for multi-level classrooms</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;