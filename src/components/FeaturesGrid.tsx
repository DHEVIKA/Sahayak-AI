import { Card } from "@/components/ui/card";
import { BookOpen, Globe, WifiOff, Target, FileImage, Volume2 } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "AI-Powered Lesson Plans",
    description: "Generate structured lessons instantly by grade, topic & language",
    color: "bg-education-green",
    bgColor: "bg-education-green/10",
    borderColor: "border-education-green/20"
  },
  {
    icon: Globe,
    title: "Regional Language Support",
    description: "Supports Hindi, Tamil & other local languages for inclusivity",
    color: "bg-education-orange",
    bgColor: "bg-education-orange/10",
    borderColor: "border-education-orange/20"
  },
  {
    icon: WifiOff,
    title: "Offline Capability",
    description: "Works even without internet or power — perfect for rural areas",
    color: "bg-education-blue",
    bgColor: "bg-education-blue/10",
    borderColor: "border-education-blue/20"
  },
  {
    icon: Target,
    title: "Personalized Content",
    description: "Grade-specific content that adapts to multi-level classrooms",
    color: "bg-education-purple",
    bgColor: "bg-education-purple/10",
    borderColor: "border-education-purple/20"
  },
  {
    icon: FileImage,
    title: "Visual Lesson Outputs",
    description: "Printable & visual-ready lesson plans and quizzes",
    color: "bg-education-pink",
    bgColor: "bg-education-pink/10",
    borderColor: "border-education-pink/20"
  },
  {
    icon: Volume2,
    title: "Audio Output",
    description: "Text-to-speech feature to support auditory learners",
    color: "bg-education-yellow",
    bgColor: "bg-education-yellow/10",
    borderColor: "border-education-yellow/20"
  }
];

const FeaturesGrid = () => {
  return (
    <section className="py-24 bg-gradient-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Everything You Need for 
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent ml-2">
              Modern Teaching
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sahayak AI combines cutting-edge artificial intelligence with practical teaching needs 
            to transform how educators create and deliver lessons.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className={`group p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-2 cursor-pointer border ${feature.borderColor} ${feature.bgColor} backdrop-blur-sm animate-fade-in`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="space-y-4">
                {/* Icon */}
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Learn More Link */}
                <div className="pt-2">
                  <span className="text-primary font-medium text-sm group-hover:underline">
                    Learn more →
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in" style={{animationDelay: '0.6s'}}>
          <p className="text-muted-foreground mb-6">
            Ready to revolutionize your teaching experience?
          </p>
          <div className="flex items-center justify-center space-x-4">
            <button className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity shadow-elegant">
              Start Free Trial
            </button>
            <button className="border border-border px-8 py-3 rounded-lg font-medium hover:bg-muted transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;