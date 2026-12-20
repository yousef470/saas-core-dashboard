import useTestimonials from "../../../hooks/useTestimonials";
import useTheme from "../../../hooks/useTheme";
import SectionTitle from "../ui/SectionTitle";
import TestimonialCard from "../ui/TestimonialCard";

export default function Testimonials() {
  const { testimonials } = useTestimonials();
  const { t, lang } = useTheme();

  const isArabic = lang === "ar";

  return (
    <section className="bg-slate-50 py-16 transition-colors sm:py-20 lg:py-32 dark:bg-[#050b16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          badge={t.landing.testimonials.badge}
          title={t.landing.testimonials.title}
          subtitle={t.landing.testimonials.subtitle}
        />

        {/* Demo Testimonials Notice */}
        <div
          className="
            mx-auto
            mt-8
            max-w-3xl
            rounded-3xl
            border
            border-indigo-200
            bg-indigo-50
            p-5
            text-center
            dark:border-indigo-500/20
            dark:bg-indigo-500/10
            sm:mt-10
            sm:p-7
          "
        >
          <span
            className="
              inline-flex
              rounded-full
              bg-indigo-100
              px-3
              py-1
              text-xs
              font-semibold
              text-indigo-700
              dark:bg-indigo-500/20
              dark:text-indigo-300
            "
          >
            {isArabic ? "آراء تجريبية" : "DEMO TESTIMONIALS"}
          </span>

          <h3
            className="
              mt-4
              text-lg
              font-bold
              text-slate-900
              dark:text-white
              sm:text-xl
            "
          >
            {isArabic
              ? "هذه مجرد أمثلة توضيحية"
              : "These Are Sample Testimonials"}
          </h3>

          <p
            className="
              mx-auto
              mt-3
              max-w-2xl
              text-sm
              leading-7
              text-slate-600
              dark:text-slate-300
              sm:text-base
            "
          >
            {isArabic
              ? "الآراء والأسماء المعروضة بالأسفل محتوى تجريبي لتوضيح شكل قسم التقييمات داخل القالب، ولا تمثل آراء أو تجارب عملاء حقيقيين."
              : "The testimonials and names below are fictional sample content to demonstrate the testimonials section. They do not represent feedback from real customers."}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-7 lg:mt-20 lg:grid-cols-3 lg:gap-8">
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
