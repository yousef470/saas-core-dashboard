import { CheckCircle2, Download, Home, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useCheckout from "../../hooks/useCheckout";
import { generateInvoice } from "../../services/checkout/invoiceService";
import { downloadDemoTemplate } from "../../services/checkout/downloadService";

import useTheme from "../../hooks/useTheme";
import { downloadInvoicePDF } from "../../services/checkout/pdfService";

export default function CheckoutSuccess() {
  const { t, lang } = useTheme();

  const {
    selectedPlan,
    subtotal,
    discountAmount,
    total,
    customer,
    paymentMethod,
    order,
  } = useCheckout();

  const invoice = generateInvoice({
    ...(order || {}),
    plan: selectedPlan,
    total: order?.total ?? total,
    customer: order?.customer ?? customer,
    paymentMethod: order?.paymentMethod ?? paymentMethod,
    subtotal: order?.subtotal ?? subtotal,
    discount: order?.discount ?? discountAmount,
  });

  const orderId = invoice.orderId;

  const getLocalizedValue = (value) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[lang] || value.en || value.ar || "";
    }
    return typeof value === "string" ? value : "";
  };

  const planName = getLocalizedValue(selectedPlan?.name);

  const handleDownload = () => {
    downloadDemoTemplate();
  };

  const handleInvoice = () => {
    downloadInvoicePDF(invoice);
  };

  return (
    <section 
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-100 dark:bg-[#060a13] flex items-center justify-center px-4 py-12 transition-colors duration-300"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-2xl w-full rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-xl dark:border-white/10 dark:bg-[#111827] text-slate-900 dark:text-white"
      >
        <CheckCircle2
          size={80}
          className="mx-auto text-emerald-500 dark:text-emerald-400"
        />

        <h1 className="text-3xl sm:text-4xl font-extrabold mt-6 tracking-tight">
          {t?.landing?.checkout?.paymentSuccessful || "تم الدفع بنجاح"}
        </h1>

        <p className="text-slate-600 dark:text-slate-400 mt-3 text-sm sm:text-base">
          {t?.landing?.checkout?.purchaseSuccessMessage || "شكراً لك! تم إتمام طلبك بنجاح وجاهز للاستخدام."}
        </p>

        {/* تفاصيل الفاتورة والطلب */}
        <div className="mt-8 rounded-2xl bg-slate-50 dark:bg-[#0f172a] p-6 space-y-3.5 border border-slate-200/80 dark:border-slate-800 text-sm">
          
          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t?.landing?.checkout?.customer || "العميل"}
            </span>
            <span className="font-semibold text-slate-900 dark:text-slate-200">
              {customer?.fullName || "-"}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t?.landing?.checkout?.plan || "الخطة"}
            </span>
            <span className="font-semibold text-slate-900 dark:text-slate-200">
              {planName || "-"}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t?.landing?.checkout?.total || "الإجمالي"}
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold text-base">
              ${total.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t?.landing?.checkout?.orderId || "رقم الطلب"}
            </span>
            <span className="font-mono text-slate-800 dark:text-slate-300">
              {orderId}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t?.landing?.checkout?.transactionId || "رقم المعاملة"}
            </span>
            <span className="font-mono text-slate-800 dark:text-slate-300">
              {invoice.transactionId}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t?.landing?.checkout?.paymentMethod || "طريقة الدفع"}
            </span>
            <span className="capitalize text-slate-800 dark:text-slate-300">
              {invoice.paymentMethod}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t?.landing?.checkout?.purchaseDate || "تاريخ الشراء"}
            </span>
            <span className="text-slate-800 dark:text-slate-300">
              {invoice.issueDate}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t?.landing?.checkout?.purchaseTime || "وقت الشراء"}
            </span>
            <span className="text-slate-800 dark:text-slate-300">
              {invoice.issueTime}
            </span>
          </div>

        </div>

        {/* أزرار التحميل */}
        <div className="grid md:grid-cols-2 gap-4 mt-8">
          <button
            onClick={handleDownload}
            className="rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 px-4 font-semibold flex justify-center items-center gap-2 transition-all shadow-md shadow-indigo-600/20"
          >
            <Download size={18} />
            {t?.landing?.checkout?.downloadTemplate || "تحميل القالب"}
          </button>

          <button
            onClick={handleInvoice}
            className="rounded-2xl border border-slate-300 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-800 py-3.5 px-4 font-semibold flex justify-center items-center gap-2 transition-all"
          >
            <Download size={18} />
            {t?.landing?.checkout?.downloadInvoice || "تحميل الفاتورة"}
          </button>
        </div>

        {/* أزرار التنقل (الرئيسية وبوابة العميل) */}
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <Link
            to="/"
            className="rounded-2xl border border-slate-300 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-800 py-3.5 px-4 flex justify-center items-center gap-2 font-medium transition-all"
          >
            <Home size={18} />
            {t?.landing?.checkout?.backHome || "الرئيسية"}
          </Link>

          <Link
            to="/portal"
            className="rounded-2xl border border-slate-300 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-800 py-3.5 px-4 flex justify-center items-center gap-2 font-medium transition-all text-indigo-600 dark:text-indigo-400"
          >
            <LayoutDashboard size={18} />
            {t?.landing?.checkout?.dashboard || "بوابة العميل"}
          </Link>
        </div>

      </motion.div>
    </section>
  );
}