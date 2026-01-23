import { Database, BarChart3, Code, TrendingUp, Users } from "lucide-react";

const skillCategories = [
  {
    icon: Database,
    title: "Data Analysis",
    skills: [
      { name: "SQL", level: "Core" },
      { name: "Excel (PivotTables, Lookups)", level: "Core" },
      { name: "EDA", level: "Core" },
      { name: "Data Cleaning & Validation", level: "Core" },
      { name: "Feature Engineering", level: "Working" },
    ],
  },
  {
    icon: BarChart3,
    title: "Visualisation & BI",
    skills: [
      { name: "Power BI", level: "Core" },
      { name: "Tableau", level: "Working" },
      { name: "Dashboard Design", level: "Core" },
      { name: "KPI Tracking", level: "Working" },
      { name: "Storytelling with Data", level: "Core" },
    ],
  },
  {
    icon: Code,
    title: "Programming",
    skills: [
      { name: "Python (pandas, NumPy, scikit-learn)", level: "Core" },
      { name: "R", level: "Working" },
      { name: "Jupyter/Colab", level: "Core" },
      { name: "Git", level: "Working" },
    ],
  },
  {
    icon: TrendingUp,
    title: "Statistics & ML",
    skills: [
      { name: "Statistical Modelling", level: "Working" },
      { name: "Regression/Classification", level: "Core" },
      { name: "Model Evaluation", level: "Working" },
      { name: "Basic NLP", level: "Familiar" },
    ],
  },
  {
    icon: Users,
    title: "Collaboration",
    skills: [
      { name: "Agile Teamwork", level: "Core" },
      { name: "Documentation", level: "Core" },
      { name: "Stakeholder Communication", level: "Core" },
    ],
  },
];

const levelColors = {
  Core: "bg-primary/20 text-primary border-primary/30",
  Working: "bg-secondary text-muted-foreground border-border",
  Familiar: "bg-muted text-muted-foreground border-border/50",
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 lg:py-32 bg-secondary/20 relative">
      <div className="absolute inset-0 telemetry-grid opacity-5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Skills
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          {/* Skills grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="p-6 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 card-lift carbon-texture"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills list */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-sm text-muted-foreground">
                        {skill.name}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${
                          levelColors[skill.level as keyof typeof levelColors]
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Decorative telemetry indicator */}
                <div className="mt-5 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full ${
                        i < category.skills.filter((s) => s.level === "Core").length
                          ? "bg-primary/60"
                          : "bg-border"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
