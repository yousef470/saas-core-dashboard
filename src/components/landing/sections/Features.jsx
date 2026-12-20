import SectionTitle from "../ui/SectionTitle";
import FeatureCard from "../ui/FeatureCard";
import useFeatures from "../../../hooks/useFeatures";
import useTheme from "../../../hooks/useTheme";

export default function Features() {
  const { features, sectionSettings } = useFeatures();
  const { t, lang } = useTheme();

  const isAr = lang === "ar";
  const currentLang = isAr ? "ar" : "en";

  const getSectionText = (key, fallback) => {
    const savedValue = sectionSettings?.[key]?.[currentLang];

    if (typeof savedValue === "string") {
      return savedValue;
    }

    return t?.landing?.features?.[key] || fallback;
  };

  const badgeText = getSectionText(
    "badge",
    isAr ? "لماذا اخترتنا؟" : "Why SaaS Core Pro?",
  );

  const titleText = getSectionText(
    "title",
    isAr ? "كل ما تحتاجه للبدء" : "Everything Included",
  );

  const subtitleText = getSectionText(
    "subtitle",
    isAr
      ? "إطلاق مشروعك القادم مع لوحة تحكم متكاملة ومجهزة بكل ما تحتاجه الشركات الحديثة."
      : "Launch your next SaaS project with a production-ready dashboard template packed with everything modern businesses need.",
  );

  return (
    <section
      id="features"
      dir={isAr ? "rtl" : "ltr"}
      className="bg-slate-50 py-16 transition-colors dark:bg-[#060a13] sm:py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          badge={badgeText}
          title={titleText}
          subtitle={subtitleText}
        />

        <div className="grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          {features
            .filter((feature) => feature.enabled)
            .map((feature) => (
              <FeatureCard key={feature.id} {...feature} />
            ))}
        </div>
      </div>
    </section>
  );
}