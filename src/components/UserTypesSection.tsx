import { Card } from "@/components/ui/card";
import { GraduationCap, Users, Building2 } from "lucide-react";

const userTypes = [
  {
    icon: GraduationCap,
    title: "Teachers and Educators",
    description: "Create Engaging Lessons: Generate personalized, grade-appropriate content that resonates with your students and saves hours of preparation time.",
    bgColor: "bg-education-blue/10",
    iconBg: "bg-education-blue",
    image: "👨‍🏫"
  },
  {
    icon: Building2,
    title: "Schools and Institutions", 
    description: "Empower Your Faculty: Provide your teachers with AI-powered tools to create consistent, high-quality educational content across all subjects and grades.",
    bgColor: "bg-education-green/10",
    iconBg: "bg-education-green",
    image: "🏫"
  },
  {
    icon: Users,
    title: "Educational Organizations",
    description: "Scale Quality Education: Reach more students with standardized, culturally-relevant content that works offline in remote and underserved communities.",
    bgColor: "bg-education-purple/10",
    iconBg: "bg-education-purple",
    image: "🌍"
  }
];

const UserTypesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Who's using Sahayak AI?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From individual teachers to large educational institutions, 
            discover how Sahayak AI is transforming education across India.
          </p>
        </div>

        {/* User Types Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {userTypes.map((userType, index) => (
            <Card 
              key={userType.title}
              className={`group p-8 hover:shadow-card transition-all duration-300 hover:-translate-y-2 cursor-pointer ${userType.bgColor} border-0 animate-fade-in`}
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="space-y-6">
                {/* Icon and Image */}
                <div className="flex items-center justify-between">
                  <div className={`w-16 h-16 ${userType.iconBg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <userType.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl animate-float" style={{animationDelay: `${index * 0.5}s`}}>
                    {userType.image}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {userType.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {userType.description}
                  </p>
                </div>

                {/* Stats or CTA */}
                <div className="pt-4 border-t border-border/50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {index === 0 ? "50K+ teachers" : index === 1 ? "1K+ schools" : "100+ organizations"}
                    </span>
                    <span className="text-primary font-medium text-sm group-hover:underline">
                      Learn more →
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fade-in" style={{animationDelay: '0.8s'}}>
          <div>
            <p className="text-3xl font-bold text-primary mb-2">500K+</p>
            <p className="text-muted-foreground">Lessons Generated</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary mb-2">10K+</p>
            <p className="text-muted-foreground">Active Teachers</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary mb-2">15+</p>
            <p className="text-muted-foreground">Languages Supported</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary mb-2">98%</p>
            <p className="text-muted-foreground">Teacher Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserTypesSection;