import { Heart, BookOpen } from "lucide-react";

const volunteering = [
  {
    icon: Heart,
    title: "NSS (National Service Scheme) Volunteer",
    organization: "National Service Scheme",
    period: "2021 – 2025",
    description:
      "Participated in community outreach and social initiatives; demonstrated responsibility and teamwork.",
  },
  {
    icon: BookOpen,
    title: "Academic Support Volunteer",
    organization: "IntoUniversity",
    period: "2025",
    description:
      "Supported learners in a group academic setting; contributed to confidence-building and study support.",
  },
];

export const VolunteeringSection = () => {
  return (
    <section id="volunteering" className="py-24 lg:py-32 bg-background relative">
      <div className="absolute inset-0 telemetry-grid opacity-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 heading-hover inline-block">
              Volunteering
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          {/* Volunteering cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {volunteering.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 card-lift"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-primary font-medium mb-1">
                      {item.organization}
                    </p>
                    <p className="text-xs text-muted-foreground mb-3">
                      {item.period}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
