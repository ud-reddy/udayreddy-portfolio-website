import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Data Science Intern",
    company: "CAPABL.",
    location: "India",
    period: "Oct 2022 – May 2025",
    bullets: [
      "Conducted EDA on multi-variable datasets; improved signal quality through cleaning, transformation, and feature analysis, reducing noise by ~25%.",
      "Built and evaluated regression/classification models; improved predictive performance through feature engineering and hyperparameter tuning (reported gains up to ~50% vs initial baselines depending on task).",
      "Communicated insights with clear visualisations (matplotlib/plotly) and concise summaries for mentors to support data-driven decisions.",
      "Collaborated in an agile-style environment across a large cohort, contributing to validation, documentation, and iterative improvements.",
    ],
  },
  {
    title: "Machine Learning Intern",
    company: "Codegnan",
    location: "Vijayawada, India",
    period: "Jun 2023 – Aug 2023",
    bullets: [
      "Designed a stock price prediction pipeline; strengthened forecasting reliability with feature engineering and model optimisation (improvements reported up to ~40% vs early iterations).",
      "Deployed predictions via a Flask API to enable real-time model access and integration into an application workflow.",
      "Performed preprocessing and EDA to identify correlations, trends, and noise patterns that informed model changes.",
    ],
  },
  {
    title: "Data Science Intern",
    company: "CodTech",
    location: "Hyderabad, India",
    period: "Jun 2024 – Oct 2024",
    bullets: [
      "Performed EDA on the Car Features & MSRP dataset; identified key relationships to guide feature selection.",
      "Cleaned, transformed, and engineered features from raw data, substantially improving dataset usability (reported improvements up to ~90% consistency/quality for downstream analysis).",
      "Built a Housing Price Prediction regression model with systematic evaluation and error analysis; presented findings with clear visualisations.",
    ],
  },
  {
    title: "Business Intelligence Intern",
    company: "Excelr IT Solutions",
    location: "Remote",
    period: "May 2024 – Jul 2024",
    bullets: [
      "Analysed 2023 F1 race pace dataset and built a Power BI dashboard comparing teams and drivers with clear, interpretable visuals.",
      "Designed insights for quick scanning: pace trends, comparative benchmarks, and performance narratives for non-technical viewers.",
    ],
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-background relative">
      <div className="absolute inset-0 telemetry-grid opacity-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 heading-hover inline-block">
              Experience
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border" />

            {/* Experience cards */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8 md:pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-8 top-0 w-4 h-4 -translate-x-1/2 bg-primary rounded-full border-4 border-background" />

                  {/* Card */}
                  <div className="p-6 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 card-lift">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-1">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-primary font-medium">
                          <Briefcase className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet, bulletIndex) => (
                        <li
                          key={bulletIndex}
                          className="flex items-start gap-3 text-sm text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
