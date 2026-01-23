
export const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background relative">
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 telemetry-grid opacity-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 heading-hover inline-block">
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

        </div>
      </div>
    </section>
  );
};
