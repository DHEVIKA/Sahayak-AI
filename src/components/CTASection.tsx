import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const benefits = [
  "Generate unlimited lesson plans",
  "Support for 15+ regional languages", 
  "100% offline capability",
  "Visual and audio outputs",
  "Grade-specific personalization",
  "Free trial with no commitment"
];

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-primary relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                Ready to Transform Your Teaching?
              </h2>
              <p className="text-xl text-white/90 leading-relaxed">
                Join thousands of educators who are already creating amazing lessons with Sahayak AI. 
                Start your free trial today and experience the future of education.
              </p>
            </div>

            {/* Benefits List */}
            <div className="grid sm:grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <div 
                  key={benefit}
                  className="flex items-center space-x-3 animate-slide-up"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <CheckCircle className="w-5 h-5 text-white/80 flex-shrink-0" />
                  <span className="text-white/90 text-sm">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 transition-colors shadow-xl font-semibold px-8"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
              >
                Watch Demo Video
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center space-x-6 pt-6 border-t border-white/20">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">4.9★</p>
                <p className="text-white/70 text-xs">User Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">30-Day</p>
                <p className="text-white/70 text-xs">Free Trial</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-white/70 text-xs">Support</p>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Preview */}
          <div className="space-y-4 animate-slide-up" style={{animationDelay: '0.3s'}}>
            {/* Demo Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-white/90 text-sm font-medium">Generate Lesson Plan</p>
                    <p className="text-white/70 text-xs mt-1">Subject: Mathematics | Grade: 5 | Language: Hindi</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-white/90 text-sm">✓ Lesson structure created</p>
                    <p className="text-white/90 text-sm">✓ Visual aids generated</p>
                    <p className="text-white/90 text-sm">✓ Audio narration ready</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-white">2min</p>
                  <p className="text-white/70 text-xs">Average creation time</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">15+</p>
                  <p className="text-white/70 text-xs">Languages supported</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;