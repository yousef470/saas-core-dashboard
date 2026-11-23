import useTestimonials from "../../../hooks/useTestimonials";
import useTheme from "../../../hooks/useTheme";

import SectionTitle from "../ui/SectionTitle";
import TestimonialCard from "../ui/TestimonialCard";

export default function Testimonials() {
  const { testimonials } = useTestimonials();
  const { t, lang } = useTheme();

  return (
    <section className="bg-slate-50 py-32 dark:bg-[#050b16]">

      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          badge={t.landing.testimonials.badge}
          title={t.landing.testimonials.title}
          subtitle={t.landing.testimonials.subtitle}
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials
            .filter((item) => item.enabled)
            .map((item) => (
              <TestimonialCard
                key={item.id}
                {...item}
                lang={lang}
              />
            ))}

        </div>

      </div>

    </section>
  );
}