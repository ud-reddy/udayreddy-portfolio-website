import { Trophy, Users, Target } from "lucide-react";

const highlights = [
  { icon: Trophy, label: "President — Nimra Literary Club" },
  { icon: Users, label: "Table Tennis Coordinator — Nimra College" },
  { icon: Target, label: "Inter-university Table Tennis Participant" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background relative">
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 telemetry-grid opacity-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          {/* Bio content */}
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-12">
            <p>
              Postgraduate Data Science and Analytics student at University of Leeds with hands-on experience across machine learning, exploratory analysis, and real-world projects through internships. Comfortable translating complex data into clear insights for both technical and non-technical audiences.
            </p>
            <p>
              Leadership and communication strengthened as President of an undergraduate Literary Club and through coordinating events. Known for organised execution, calm problem-solving, and a performance-minded approach to analysis.
            </p>
            <p className="text-foreground/80 italic border-l-2 border-primary pl-4">
              "Inspired by high-performance engineering and clean telemetry—subtle, precise, and purpose-driven."
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-secondary/30 border border-border rounded-xl hover:border-primary/30 transition-all duration-300 card-lift"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <highlight.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {highlight.label}
                </span>
              </div>
            ))}
          </div>

          {/* Earlier leadership note */}
          <p className="mt-6 text-sm text-muted-foreground">
            Earlier: Vikings House Captain (High School)
          </p>
        </div>
      </div>
    </section>
  );
};
