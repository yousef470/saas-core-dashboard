import SectionTitle from "../ui/SectionTitle";
import FeatureCard from "../ui/FeatureCard";
import useFeatures from "../../../hooks/useFeatures";
import useTheme from "../../../hooks/useTheme";

export default function Features() {
  const { features } = useFeatures();
  const { t, lang } = useTheme();

  // التأكد من استخراج النصوص بحسب اللغة من t أو استخدام البديل المترجم
  const isAr = lang === "ar";

  const badgeText = t?.landing?.features?.badge || (isAr ? "لماذا اخترتنا؟" : "Why SaaS Core Pro?");
  const titleText = t?.landing?.features?.title || (isAr ? "كل ما تحتاجه للبدء" : "Everything Included");
  const subtitleText =
    t?.landing?.features?.subtitle ||
    (isAr
      ? "إطلاق مشروعك القادم مع لوحة تحكم متكاملة ومجهزة بكل ما تحتاجه الشركات الحديثة."
      : "Launch your next SaaS project with a production-ready dashboard template packed with everything modern businesses need.");

  return (
    <section
      id="features"
      dir={isAr ? "rtl" : "ltr"}
      className="bg-slate-50 py-32 dark:bg-[#060a13]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          badge={badgeText}
          title={titleText}
          subtitle={subtitleText}
        />

        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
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