import { ArrowDown, Database, BarChart3, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TelemetryLine } from "@/components/TelemetryLine";

const statBadges = [
  { icon: Database, label: "Power BI + SQL" },
  { icon: BarChart3, label: "Dashboards & storytelling" },
  { icon: Brain, label: "ML + EDA experience" },
];

export const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-dark"
    >
      {/* Background grid */}
      <div className="absolute inset-0 telemetry-grid opacity-30" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-4 opacity-0 animate-fade-in heading-hover inline-block">
            Uday Kiran Reddy Mule
          </h1>

          {/* Role */}
          <p className="text-xl sm:text-2xl md:text-3xl font-medium text-primary mb-6 opacity-0 animate-fade-in stagger-1">
            Data Analyst
          </p>

          {/* Tagline */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-4 opacity-0 animate-fade-in stagger-2 italic">
            "Turning messy data into calm, decisive stories — fast, precise, and human."
          </p>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in stagger-3">
            MSc Data Science & Analytics (University of Leeds). I build dashboards, analyses, and models that help teams see what matters and act with confidence.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 opacity-0 animate-fade-in stagger-4">
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium glow-red-subtle hover:glow-red transition-all duration-300"
            >
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="border-border text-foreground hover:bg-secondary hover:border-primary/50 px-8 py-6 text-lg font-medium transition-all duration-300"
            >
              Contact
            </Button>
          </div>

          {/* Stats badges */}
          <div className="flex flex-wrap justify-center gap-3 opacity-0 animate-fade-in stagger-5">
            {statBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-secondary/50 border border-border rounded-full text-sm text-muted-foreground hover:border-primary/30 hover:text-foreground transition-all duration-300"
              >
                <badge.icon className="w-4 h-4 text-primary" />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in stagger-6">
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            aria-label="Scroll to about section"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown className="w-5 h-5 animate-float" />
          </button>
        </div>
      </div>

      {/* Telemetry line */}
      <TelemetryLine />
    </section>
  );
};
