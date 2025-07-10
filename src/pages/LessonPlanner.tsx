import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, BookOpen, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const LessonPlanner = () => {
  const [grade, setGrade] = useState("3");
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("English");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    const prompt = `
      You are a helpful teacher assistant.
      Generate a full lesson plan in "${language}" for Grade ${grade} on the topic: "${topic}".

      Include:
      1. Introduction
      2. Learning Objectives
      3. Concept Explanation
      4. Interactive Activity
      5. Summary

      Make it simple, engaging, and written entirely in "${language}".
    `;
    setLoading(true);
    try {
      console.log("📩 Sending prompt to Gemini:", prompt);
      const res = await fetch("https://api-w5b64xq3ia-uc.a.run.app/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      console.log("📦 Gemini Output:", data);
      setOutput(data.output || "⚠️ Could not generate content.");
    } catch (error) {
      console.error("Error generating lesson:", error);
      setOutput("❌ Failed to fetch lesson plan. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-8 h-8 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              AI Lesson Planner
            </h1>
          </div>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Generate comprehensive lesson plans instantly with AI assistance
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>Lesson Details</span>
                </CardTitle>
                <CardDescription>
                  Fill in the details to generate your custom lesson plan
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="grade">Grade Level</Label>
                  <Input
                    id="grade"
                    type="number"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    min="1"
                    max="12"
                    placeholder="Enter grade level (1-12)"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="topic">Topic</Label>
                  <Input
                    id="topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Enter the lesson topic"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                      <SelectItem value="Tamil">Tamil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={loading || !topic.trim()}
                  className="w-full bg-gradient-primary hover:opacity-90"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Lesson Plan
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Output Display */}
            <Card>
              <CardHeader>
                <CardTitle>Generated Lesson Plan</CardTitle>
                <CardDescription>
                  Your AI-generated lesson plan will appear here
                </CardDescription>
              </CardHeader>
              <CardContent>
                {output ? (
                  <div className="bg-muted p-4 rounded-lg whitespace-pre-wrap text-sm leading-relaxed max-h-96 overflow-y-auto">
                    {output}
                  </div>
                ) : (
                  <div className="bg-muted p-8 rounded-lg text-center text-muted-foreground">
                    <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Enter lesson details and click "Generate" to create your lesson plan</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LessonPlanner;