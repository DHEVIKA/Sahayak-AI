import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Download, Star, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const LessonPlans = () => {
  const lessonPlans = [
    {
      id: 1,
      title: "Introduction to Mathematics",
      subject: "Mathematics",
      grade: "Class 5",
      duration: "45 mins",
      rating: 4.8,
      downloads: 1234,
      description: "A comprehensive introduction to basic mathematical concepts for elementary students.",
      tags: ["Numbers", "Basic Operations", "Problem Solving"]
    },
    {
      id: 2,
      title: "English Grammar Fundamentals",
      subject: "English",
      grade: "Class 6",
      duration: "50 mins",
      rating: 4.9,
      downloads: 987,
      description: "Essential grammar rules and exercises to improve English language skills.",
      tags: ["Grammar", "Writing", "Communication"]
    },
    {
      id: 3,
      title: "Science Experiments",
      subject: "Science",
      grade: "Class 7",
      duration: "60 mins",
      rating: 4.7,
      downloads: 756,
      description: "Hands-on science experiments to make learning interactive and fun.",
      tags: ["Experiments", "Lab Work", "Discovery"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Lesson Plans
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Discover comprehensive, AI-generated lesson plans designed to enhance your teaching experience
          </p>
          <Link to="/lesson-planner">
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
              <Sparkles className="w-5 h-5 mr-2" />
              Create New Lesson Plan
            </Button>
          </Link>
        </div>
      </section>

      {/* Lesson Plans Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lessonPlans.map((plan) => (
              <Card key={plan.id} className="hover:shadow-elegant transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{plan.subject}</Badge>
                    <Badge variant="outline">{plan.grade}</Badge>
                  </div>
                  <CardTitle className="text-xl">{plan.title}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{plan.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{plan.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {plan.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Download className="w-4 h-4" />
                        <span>{plan.downloads} downloads</span>
                      </div>
                      <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                        <BookOpen className="w-4 h-4 mr-2" />
                        View Plan
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LessonPlans;