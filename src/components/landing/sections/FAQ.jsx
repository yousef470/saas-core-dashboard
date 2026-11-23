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
  className="bg-white dark:bg-[#060a13] py-32" 
>
      <div className="mx-auto max-w-4xl px-6">

        <SectionTitle
          badge={t.landing.faq.badge}
          title={t.landing.faq.title}
          subtitle={t.landing.faq.subtitle}
        />

        <div className="mt-20 space-y-5">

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