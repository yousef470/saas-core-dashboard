import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  BarChart3,
  CreditCard,
  Settings,
  Globe,
  Moon,
  Sun,
  Monitor,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  UserPlus,
  Building2,
  Package,
  ShoppingCart,
  Palette,
  Rocket,
  UserRoundPlus,
} from "lucide-react";

import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";

export default function DemoGuide() {
  const {
    lang,
    darkMode,
    toggleLanguage,
    toggleDarkMode,
  } = useTheme();

  const { loginAsGuest } = useAuth();
  const navigate = useNavigate();

  const isArabic = lang === "ar";
  const pageDirection = isArabic ? "rtl" : "ltr";

  const content = {
    en: {
      back: "Back to Home",
      badge: "SAAS CORE PRO",
      title: "Explore the Complete Experience",
      description:
        "Welcome to SaaS Core Pro! Whether you want to explore a ready-made demo or build your own workspace from scratch, this guide will help you get started.",

      language: "العربية",
      theme: darkMode ? "Light Mode" : "Dark Mode",

      guestTitle: "Option 1: Explore the Guest Demo",
      guestDescription:
        "Want to see the platform before creating an account? Enter the ready-made demo with sample data and explore the Admin Dashboard and Customer Portal.",
      guestButton: "Explore Guest Demo",
      guestNote:
        "The guest demo gives you instant access to a pre-configured environment with sample data.",

      startTitle: "Option 2: Build Your Own Workspace",
      startDescription:
        "Want to start from the beginning? Create your own account and explore the platform using your own workspace instead of the pre-configured guest demo.",
      registerButton: "Create Your Account",
      startNote:
        "This option lets you experience the registration and account setup flow and explore the platform with your own account.",

      setupTitle: "How to Set Up Your Workspace",
      setupSteps: [
        {
          icon: UserPlus,
          title: "1. Create Your Account",
          description:
            "Open the registration page, enter your information, and create your own account. After registration, access the platform using your account.",
        },
        {
          icon: Building2,
          title: "2. Set Up Your Business Profile",
          description:
            "Explore your profile and settings. Organize your workspace information and configure the available account preferences.",
        },
        {
          icon: Users,
          title: "3. Manage Your Team and Customers",
          description:
            "Explore user management, team roles, permissions, and CRM tools. Organize customer information and manage your business relationships.",
        },
        {
          icon: Package,
          title: "4. Add Products and Services",
          description:
            "Explore the product management section and organize the products or services you want to manage through your workspace.",
        },
        {
          icon: ShoppingCart,
          title: "5. Manage Orders and Business Activities",
          description:
            "Explore orders, Kanban boards, and calendar tools to organize daily operations and follow your business activities.",
        },
        {
          icon: Palette,
          title: "6. Customize Your Landing Page",
          description:
            "Use the Landing Page Customizer to explore and manage sections such as the hero, features, pricing, testimonials, FAQ, and footer.",
        },
        {
          icon: BarChart3,
          title: "7. Monitor Your Business",
          description:
            "Explore analytics and dashboard interfaces to understand how business information and performance data are presented.",
        },
      ],

      guestStepsTitle: "What Can You Explore in the Guest Demo?",
      guestSteps: [
        {
          icon: LayoutDashboard,
          title: "Admin Dashboard",
          description:
            "Explore business statistics, activities, and the main dashboard overview.",
        },
        {
          icon: BriefcaseBusiness,
          title: "CRM & Business Modules",
          description:
            "Discover customer management, products, orders, Kanban, and calendar interfaces.",
        },
        {
          icon: CreditCard,
          title: "Billing & Subscriptions",
          description:
            "Explore billing pages, subscription interfaces, plans, and invoices.",
        },
        {
          icon: Users,
          title: "Customer Portal",
          description:
            "Switch between the Admin Dashboard and Customer Portal using the dashboard switcher.",
        },
      ],

      featuresTitle: "Customize Your Experience",
      features: [
        {
          icon: Globe,
          title: "Arabic & English",
          description:
            "Switch between Arabic RTL and English LTR layouts.",
        },
        {
          icon: Moon,
          title: "Dark & Light Mode",
          description:
            "Change the appearance using the theme switcher.",
        },
        {
          icon: Monitor,
          title: "Responsive Design",
          description:
            "Explore the interface on desktop, tablet, and mobile screens.",
        },
        {
          icon: Settings,
          title: "Flexible Settings",
          description:
            "Explore available settings, user management, and permission controls.",
        },
      ],

      limitationsTitle: "Important Information",
      limitations: [
        "SaaS Core Pro is a frontend template, not a hosted SaaS application.",
        "Account information and demo data are stored locally in your browser.",
        "The template does not include a backend or cloud database.",
        "It does not include production authentication or real payment processing.",
        "Some features use sample data and are intended to demonstrate the interface and user experience.",
      ],

      finalTitle: "Ready to Get Started?",
      finalDescription:
        "Explore the ready-made guest demo or create your own account and discover the SaaS Core Pro experience from the beginning.",

      finalGuest: "Explore Guest Demo",
      finalRegister: "Create Your Account",
      home: "Back to Home",
    },

    ar: {
      back: "العودة للرئيسية",
      badge: "SAAS CORE PRO",
      title: "استكشف التجربة الكاملة",
      description:
        "مرحبًا بك في SaaS Core Pro! سواء كنت تريد استكشاف ديمو جاهز أو إنشاء مساحة العمل الخاصة بك من البداية، فهذا الدليل سيساعدك على البدء.",

      language: "English",
      theme: darkMode ? "الوضع الفاتح" : "الوضع الداكن",

      guestTitle: "الخيار الأول: تجربة الديمو كضيف",
      guestDescription:
        "هل تريد التعرف على المنصة قبل إنشاء حساب؟ ادخل إلى الديمو الجاهز باستخدام بيانات تجريبية واستكشف لوحة الإدارة وبوابة العملاء.",
      guestButton: "استكشف الديمو كضيف",
      guestNote:
        "الديمو كضيف يمنحك دخولًا مباشرًا إلى بيئة جاهزة تحتوي على بيانات تجريبية.",

      startTitle: "الخيار الثاني: أنشئ مساحة العمل الخاصة بك",
      startDescription:
        "هل تريد البدء من الصفر؟ أنشئ حسابك الخاص واستكشف المنصة باستخدام مساحة العمل الخاصة بك بدلًا من الديمو الجاهز.",
      registerButton: "أنشئ حسابك الآن",
      startNote:
        "هذا الخيار يسمح لك بتجربة التسجيل وإعداد الحساب واستكشاف المنصة باستخدام حسابك الخاص.",

      setupTitle: "خطوات إعداد مساحة العمل الخاصة بك",
      setupSteps: [
        {
          icon: UserPlus,
          title: "1. أنشئ حسابك الخاص",
          description:
            "افتح صفحة التسجيل وأدخل بياناتك لإنشاء حساب جديد. بعد التسجيل، ادخل إلى المنصة باستخدام حسابك.",
        },
        {
          icon: Building2,
          title: "2. جهّز ملف نشاطك التجاري",
          description:
            "استكشف الملف الشخصي والإعدادات. نظّم معلومات مساحة العمل واضبط تفضيلات الحساب المتاحة.",
        },
        {
          icon: Users,
          title: "3. أدر فريق العمل والعملاء",
          description:
            "استكشف إدارة المستخدمين وأدوار الفريق والصلاحيات وأدوات CRM. نظّم بيانات العملاء والعلاقات التجارية.",
        },
        {
          icon: Package,
          title: "4. أضف المنتجات والخدمات",
          description:
            "استكشف قسم إدارة المنتجات ونظّم المنتجات أو الخدمات التي تريد إدارتها من خلال مساحة العمل.",
        },
        {
          icon: ShoppingCart,
          title: "5. أدر الطلبات والأنشطة التجارية",
          description:
            "استكشف الطلبات ولوحات Kanban وأدوات التقويم لتنظيم العمليات اليومية ومتابعة أنشطة العمل.",
        },
        {
          icon: Palette,
          title: "6. خصص صفحة الهبوط الخاصة بك",
          description:
            "استخدم Landing Page Customizer لاستكشاف وإدارة أقسام الصفحة مثل Hero والمميزات والأسعار والتقييمات والأسئلة الشائعة والتذييل.",
        },
        {
          icon: BarChart3,
          title: "7. تابع أداء نشاطك التجاري",
          description:
            "استكشف واجهات التحليلات ولوحة التحكم للتعرف على طريقة عرض معلومات النشاط التجاري وبيانات الأداء.",
        },
      ],

      guestStepsTitle: "ماذا يمكنك استكشافه في الديمو؟",
      guestSteps: [
        {
          icon: LayoutDashboard,
          title: "لوحة الإدارة",
          description:
            "استكشف إحصائيات النشاط التجاري والأنشطة والنظرة العامة على لوحة التحكم.",
        },
        {
          icon: BriefcaseBusiness,
          title: "CRM وأقسام إدارة الأعمال",
          description:
            "تعرف على إدارة العملاء والمنتجات والطلبات ولوحات Kanban والتقويم.",
        },
        {
          icon: CreditCard,
          title: "الفواتير والاشتراكات",
          description:
            "استكشف صفحات الفواتير وواجهات الاشتراكات والخطط والفواتير المالية.",
        },
        {
          icon: Users,
          title: "بوابة العملاء",
          description:
            "انتقل بين لوحة الإدارة وبوابة العملاء باستخدام زر التبديل الموجود في لوحة التحكم.",
        },
      ],

      featuresTitle: "خصص تجربة الاستخدام",
      features: [
        {
          icon: Globe,
          title: "العربية والإنجليزية",
          description:
            "يمكنك التبديل بين اللغة العربية بتنسيق RTL والإنجليزية بتنسيق LTR.",
        },
        {
          icon: Moon,
          title: "الوضع الداكن والفاتح",
          description:
            "غيّر مظهر المنصة باستخدام زر تبديل الثيم.",
        },
        {
          icon: Monitor,
          title: "تصميم متجاوب",
          description:
            "استكشف الواجهة على أجهزة الكمبيوتر والأجهزة اللوحية والهواتف.",
        },
        {
          icon: Settings,
          title: "إعدادات مرنة",
          description:
            "استكشف الإعدادات المتاحة وإدارة المستخدمين والتحكم في الصلاحيات.",
        },
      ],

      limitationsTitle: "معلومات مهمة",
      limitations: [
        "SaaS Core Pro هو قالب للواجهة الأمامية وليس تطبيق SaaS مستضافًا.",
        "يتم حفظ بيانات الحساب والبيانات التجريبية محليًا في المتصفح.",
        "القالب لا يتضمن Backend أو قاعدة بيانات سحابية.",
        "لا يتضمن نظام مصادقة إنتاجيًا أو معالجة مدفوعات حقيقية.",
        "بعض المميزات تستخدم بيانات تجريبية وتهدف إلى عرض تصميم الواجهة وتجربة الاستخدام.",
      ],

      finalTitle: "هل أنت مستعد للبدء؟",
      finalDescription:
        "استكشف الديمو الجاهز كضيف أو أنشئ حسابك الخاص واكتشف تجربة SaaS Core Pro من البداية.",

      finalGuest: "استكشف الديمو كضيف",
      finalRegister: "أنشئ حسابك الخاص",
      home: "العودة للرئيسية",
    },
  };

  const t = isArabic ? content.ar : content.en;

  const handleExploreGuest = () => {
    loginAsGuest("admin");
    navigate("/dashboard");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  // Explicit light & dark colors for top header buttons
  const toolbarBtnClass =
    "group inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-semibold text-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700/80 dark:bg-[#111827] dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-slate-800 dark:hover:text-white";

  const cardClass =
    "group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300/90 hover:shadow-md hover:shadow-indigo-950/[0.04] dark:border-slate-800 dark:bg-[#0f172a] dark:hover:border-indigo-500/40 dark:hover:shadow-indigo-500/10 sm:p-7";

  const iconClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-200/70 bg-indigo-50/90 text-indigo-600 transition-colors duration-200 group-hover:bg-indigo-100/80 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400 dark:group-hover:bg-indigo-500/15";

  const primaryBtnClass =
    "flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-600/25 active:translate-y-0";

  const secondaryBtnClass =
    "flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300/90 bg-slate-50/80 px-5 text-sm font-bold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 active:translate-y-0 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300";

  const renderCards = (items) =>
    items.map((item, index) => {
      const Icon = item.icon;

      return (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: 0.35,
            delay: Math.min(index * 0.05, 0.25),
          }}
          className={cardClass}
        >
          <div className={`${iconClass} mb-5`}>
            <Icon size={21} />
          </div>

          <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {item.title}
          </h3>

          <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-slate-400">
            {item.description}
          </p>
        </motion.div>
      );
    });

  return (
    <div
      dir={pageDirection}
      className="min-h-screen overflow-x-clip bg-[#f8fafc] text-slate-900 transition-colors duration-300 selection:bg-indigo-500/20 selection:text-indigo-700 dark:bg-[#070b14] dark:text-slate-100 dark:selection:text-indigo-200"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-44 left-1/2 h-[460px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/[0.06] blur-[140px] dark:bg-indigo-500/[0.09]" />
        <div className="absolute bottom-0 end-0 h-[380px] w-[420px] rounded-full bg-violet-500/[0.05] blur-[130px] dark:bg-violet-500/[0.07]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Header */}
        <header className="mb-14 flex flex-wrap items-center justify-between gap-4 sm:mb-16">
          <button
            type="button"
            onClick={() => navigate("/")}
            className={toolbarBtnClass}
          >
            {isArabic ? (
              <ArrowRight
                size={17}
                className="text-slate-500 transition-colors group-hover:text-indigo-700 dark:text-slate-400 dark:group-hover:text-indigo-300"
              />
            ) : (
              <ArrowLeft
                size={17}
                className="text-slate-500 transition-colors group-hover:text-indigo-700 dark:text-slate-400 dark:group-hover:text-indigo-300"
              />
            )}
            <span>{t.back}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className={toolbarBtnClass}
            >
              <Globe
                size={17}
                className="text-indigo-600 transition-colors group-hover:text-indigo-700 dark:text-indigo-400 dark:group-hover:text-indigo-300"
              />
              <span>{t.language}</span>
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className={toolbarBtnClass}
            >
              {darkMode ? (
                <Sun
                  size={17}
                  className="text-amber-400 transition-transform duration-300 group-hover:rotate-45"
                />
              ) : (
                <Moon
                  size={17}
                  className="text-indigo-600 transition-transform duration-300 group-hover:-rotate-12"
                />
              )}
              <span>{t.theme}</span>
            </button>
          </div>
        </header>

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-16 text-center sm:mb-20"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/90 px-4 py-1.5 text-xs font-bold tracking-wider text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300">
            <BookOpen size={14} />
            {t.badge}
          </span>

          <h1 className="mx-auto max-w-4xl text-3xl font-black leading-[1.2] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.4rem]">
            {t.title}
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-slate-600 dark:text-slate-400 sm:text-base">
            {t.description}
          </p>
        </motion.section>

        {/* Two Main Options */}
        <section className="mb-20 grid gap-6 md:grid-cols-2 lg:gap-7">
          {/* Primary Option: Guest Demo */}
          <div className="flex flex-col justify-between rounded-3xl border border-indigo-200/90 bg-white p-6 shadow-md shadow-indigo-950/[0.04] dark:border-indigo-500/30 dark:bg-[#0f172a] dark:shadow-indigo-500/[0.06] sm:p-8">
            <div>
              <div className={`${iconClass} mb-6 h-13 w-13 rounded-2xl`}>
                <LayoutDashboard size={24} />
              </div>

              <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                {t.guestTitle}
              </h2>

              <p className="mt-3.5 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {t.guestDescription}
              </p>

              <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/75 p-4 text-sm leading-7 text-indigo-900 dark:border-indigo-500/20 dark:bg-indigo-500/[0.08] dark:text-indigo-200">
                {t.guestNote}
              </div>
            </div>

            <button
              type="button"
              onClick={handleExploreGuest}
              className={`${primaryBtnClass} mt-7`}
            >
              <span>{t.guestButton}</span>
              {isArabic ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </button>
          </div>

          {/* Secondary Option: Create Account */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0f172a] sm:p-8">
            <div>
              <div className={`${iconClass} mb-6 h-13 w-13 rounded-2xl`}>
                <Rocket size={24} />
              </div>

              <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                {t.startTitle}
              </h2>

              <p className="mt-3.5 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {t.startDescription}
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 text-sm leading-7 text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                {t.startNote}
              </div>
            </div>

            <button
              type="button"
              onClick={handleRegister}
              className={`${secondaryBtnClass} mt-7`}
            >
              <UserRoundPlus size={18} />
              <span>{t.registerButton}</span>
              {isArabic ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </button>
          </div>
        </section>

        {/* Own Workspace Steps */}
        <section className="mb-20">
          <div className="mb-8 flex items-center gap-3.5">
            <div className={iconClass}>
              <Rocket size={21} />
            </div>

            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.setupTitle}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
            {renderCards(t.setupSteps)}
          </div>
        </section>

        {/* Guest Demo Features */}
        <section className="mb-20">
          <div className="mb-8 flex items-center gap-3.5">
            <div className={iconClass}>
              <LayoutDashboard size={21} />
            </div>

            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.guestStepsTitle}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
            {renderCards(t.guestSteps)}
          </div>
        </section>

        {/* Customization Features */}
        <section className="mb-20">
          <h2 className="mb-8 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.featuresTitle}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {renderCards(t.features)}
          </div>
        </section>

        {/* Important Information */}
        <section className="mb-20 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0f172a] sm:p-8">
          <h2 className="mb-6 text-xl font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            {t.limitationsTitle}
          </h2>

          <div className="space-y-4">
            {t.limitations.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3.5 rounded-xl bg-slate-50/70 px-3.5 py-2.5 dark:bg-slate-900/50"
              >
                <CheckCircle2
                  size={19}
                  className="mt-1 shrink-0 text-indigo-600 dark:text-indigo-400"
                />

                <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="rounded-3xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/80 px-6 py-12 text-center shadow-xs dark:border-indigo-500/25 dark:from-[#0f172a] dark:via-[#0f172a] dark:to-[#171329] sm:px-10 sm:py-14">
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.finalTitle}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            {t.finalDescription}
          </p>

          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={handleExploreGuest}
              className={`${primaryBtnClass} sm:flex-1`}
            >
              <span>{t.finalGuest}</span>
              {isArabic ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
            </button>

            <button
              type="button"
              onClick={handleRegister}
              className={`${secondaryBtnClass} sm:flex-1`}
            >
              <UserRoundPlus size={17} />
              <span>{t.finalRegister}</span>
            </button>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              <span>{t.home}</span>
              <ExternalLink size={14} />
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-10 pb-6 text-center text-xs text-slate-500 dark:text-slate-500">
          © {new Date().getFullYear()} SaaS Core Pro. All rights reserved.
        </footer>
      </div>
    </div>
  );
}