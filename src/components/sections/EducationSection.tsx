import { useState } from "react";
import { GraduationCap, Award, ChevronDown, ChevronUp } from "lucide-react";

const mscModules = [
  "Data Science",
  "Statistical Theory and Methods",
  "Programming for Data Science",
  "Business Analytics and Decision Science",
  "Statistical Learning",
  "Machine Learning in Practice",
  "Deep Learning",
  "Learning Skills through Case Studies",
];

const btechCoursework = [
  "Data Structures & Algorithms",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "Software Engineering",
  "OOP",
  "Web Technologies",
  "Discrete Mathematics",
  "Probability & Statistics",
  "Computer Architecture",
  "AI/ML Fundamentals",
];

const earlierEducation = [
  {
    school: "Delhi Public School, Vijayawada",
    level: "Senior Secondary",
    period: "Jun 2019 – May 2021",
  },
  {
    school: "Sri Chaitanya Techno School, Vijayawada",
    level: "High School",
    period: "Jun 2019",
  },
];

export const EducationSection = () => {
  const [showEarlier, setShowEarlier] = useState(false);

  return (
    <section id="education" className="py-24 lg:py-32 bg-secondary/20 relative">
      <div className="absolute inset-0 telemetry-grid opacity-5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 heading-hover inline-block">
              Education
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          {/* Education cards */}
          <div className="space-y-6">
            {/* MSc Card */}
            <div className="p-6 md:p-8 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 card-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    MSc Data Science and Analytics
                  </h3>
                  <p className="text-primary font-medium">University of Leeds, UK</p>
                  <p className="text-sm text-muted-foreground">Sep 2025 – Sep 2026</p>
                </div>
              </div>

              {/* Modules */}
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-3">Modules:</p>
                <div className="flex flex-wrap gap-2">
                  {mscModules.map((module, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-secondary border border-border rounded-full text-muted-foreground hover:border-primary/30 hover:text-foreground transition-colors duration-200"
                    >
                      {module}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* BTech Card */}
            <div className="p-6 md:p-8 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 card-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h3 className="text-xl font-semibold text-foreground">
                      BTech Computer Science and Engineering
                    </h3>
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      <Award className="w-3 h-3" />
                      First Class Distinction
                    </span>
                  </div>
                  <p className="text-primary font-medium">JNTUK University</p>
                  <p className="text-sm text-muted-foreground">Dec 2021 – Jun 2025</p>
                </div>
              </div>

              {/* Coursework */}
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-3">Relevant Coursework:</p>
                <div className="flex flex-wrap gap-2">
                  {btechCoursework.map((course, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-secondary border border-border rounded-full text-muted-foreground hover:border-primary/30 hover:text-foreground transition-colors duration-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Earlier Education Accordion */}
            <div className="border border-border rounded-2xl overflow-hidden">
              <button
                onClick={() => setShowEarlier(!showEarlier)}
                className="w-full p-4 bg-card flex items-center justify-between text-left hover:bg-secondary/50 transition-colors duration-200"
              >
                <span className="text-sm font-medium text-muted-foreground">
                  Earlier Education
                </span>
                {showEarlier ? (
                  <ChevronUp className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  showEarlier ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-4 pt-0 space-y-3">
                  {earlierEducation.map((edu, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <div>
                        <span className="text-foreground">{edu.school}</span>
                        <span className="text-muted-foreground"> — {edu.level}</span>
                      </div>
                      <span className="text-muted-foreground text-xs">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
