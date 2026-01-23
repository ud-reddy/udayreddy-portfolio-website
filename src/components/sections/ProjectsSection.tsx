import { ExternalLink, Github, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const featuredProject = {
  title: "Polyglot Harmony — Multilingual Chatbot",
  description:
    "Multilingual conversational chatbot with language detection and translation pipeline to support cross-language communication.",
  tech: ["Python", "NLP", "Transformers", "GitHub Collaboration"],
  github: "https://github.com/ud-reddy/Hack4Unity-Polyglot-Harmony-AI-Bot/blob/main/README.md",
  isFeatured: true,
};

const projects = [
  {
    title: "CheerJP 2025 — Retro Game Boy Web Console",
    description:
      "A retro-style web console experience with a playful UI and interactive controls.",
    tech: ["JavaScript", "TypeScript", "Web Development"],
    github: "https://github.com/ud-reddy/CheerPJ-2025",
  },
  {
    title: "Stock Price Prediction (ML + API)",
    description:
      "Stock forecasting pipeline with a deployed Flask API for serving predictions.",
    tech: ["Python", "scikit-learn", "Flask", "pandas"],
    github: "https://github.com/ud-reddy/Stock-price-prediction-ML/blob/main/README.md",
  },
  {
    title: "House Price Prediction",
    description:
      "Regression modelling project with evaluation and error analysis; focus on clean feature engineering and interpretability.",
    tech: ["Python", "Regression", "Evaluation"],
  },
  {
    title: "Car Features & MSRP — EDA",
    description:
      "Exploratory analysis to uncover relationships between vehicle features and pricing; emphasis on cleaning and clear visual storytelling.",
    tech: ["Python", "EDA", "Visualisation"],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 lg:py-32 bg-secondary/20 relative">
      <div className="absolute inset-0 telemetry-grid opacity-5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 heading-hover inline-block">
              Projects
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          {/* Featured Project */}
          <div className="mb-10">
            <div className="p-6 md:p-8 bg-card border-2 border-primary/30 rounded-2xl relative overflow-hidden">
              {/* Featured badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs font-medium text-primary">
                <Star className="w-3 h-3" />
                Featured
              </div>

              <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3 pr-24">
                {featuredProject.title}
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl">
                {featuredProject.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {featuredProject.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-sm bg-secondary border border-border rounded-full text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {featuredProject.github && (
                <Button
                  asChild
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="p-6 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 card-lift flex flex-col"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-0.5 text-xs bg-secondary border border-border rounded-full text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* GitHub link */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
            More projects on GitHub:{" "}
            <a
              href="https://github.com/ud-reddy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              github.com/ud-reddy
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};
