import CustomerForm from "./CustomerForm";
import PaymentMethods from "./PaymentMethods";
import PromoCode from "./PromoCode";
import OrderSummary from "./OrderSummary";
import BillingForm from "./BillingForm";
import useTheme from "../../hooks/useTheme";
import CheckoutNavbar from "./CheckoutNavbar";

export default function CheckoutLayout() {
  const { t, lang } = useTheme();

  return (
    <div 
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-50/50 text-slate-900 transition-colors duration-300 dark:bg-[#060a13] dark:text-white"
    >
      {/* Navbar العلوي للرجوع، تغيير اللغة، والثيم */}
      <CheckoutNavbar />

      <section className="py-8 sm:py-12 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="mb-8 md:mb-10 text-start">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t?.landing?.checkout?.title || "إنهاء الطلب"}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {t?.landing?.checkout?.subtitle || "قم بإكمال بياناتك لإتمام عملية الشراء بنجاح."}
            </p>
          </div>

          {/* Layout Grid */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            
            {/* Main Forms (Left Side - Order: Customer -> Payment -> Billing) */}
            <div className="space-y-6 lg:col-span-7 xl:col-span-8">
              
              {/* 1. Customer Info */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all dark:border-slate-800 dark:bg-slate-900/50">
                <CustomerForm />
              </div>

              {/* 2. Payment Options */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all dark:border-slate-800 dark:bg-slate-900/50">
                <PaymentMethods />
              </div>

              {/* 3. Billing Address */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all dark:border-slate-800 dark:bg-slate-900/50">
                <BillingForm />
              </div>

            </div>

            {/* Order Summary Sidebar (Right Side - Sticky below Navbar) */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all dark:border-slate-800 dark:bg-slate-900/50">
                <OrderSummary />
                <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
                  <PromoCode />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}