import useFAQ from "../../../hooks/useFAQ";
import useTheme from "../../../hooks/useTheme";

import SectionTitle from "../ui/SectionTitle";
import FaqItem from "../ui/FaqItem";

export default function FAQ() {
  const { faq } = useFAQ();
  const { lang, t } = useTheme();

  return (
    <section
      id="faq"
      className="bg-white py-16 transition-colors sm:py-20 lg:py-32 dark:bg-[#060a13]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionTitle
          badge={t.landing.faq.badge}
          title={t.landing.faq.title}
          subtitle={t.landing.faq.subtitle}
        />

        <div className="mt-10 space-y-3 sm:mt-14 sm:space-y-4 lg:mt-20 lg:space-y-5">
          {faq
            .filter((item) => item.enabled)
            .map((item) => (
              <FaqItem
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