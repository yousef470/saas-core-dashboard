import { XCircle, RotateCcw, Home } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

import useTheme from "../../hooks/useTheme";

export default function CheckoutCancel() {
  const { t } = useTheme();
const navigate = useNavigate();
  return (
    <section className="min-h-screen bg-[#060a13] flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, scale: .9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: .35 }}
        className="max-w-xl w-full rounded-3xl border border-white/10 bg-[#111827] p-10 text-center"
      >

        <XCircle
          size={90}
          className="mx-auto text-red-500"
        />

        <h1 className="text-4xl font-black mt-8">
          {t.landing.checkout.paymentCancelled}
        </h1>

        <p className="text-slate-400 mt-5">
{t.landing.checkout.paymentCancelledMessage}
        </p>

        <div className="mt-8 rounded-2xl bg-[#0f172a] border border-red-500/20 p-5 text-left space-y-3">

  <div className="flex justify-between">
    <span className="text-slate-400">
      {t.landing.checkout.status}
    </span>

    <span className="text-red-400">
      {t.landing.checkout.cancelled}
    </span>
  </div>

  <div className="flex justify-between">
    <span className="text-slate-400">
      {t.landing.checkout.reason}
    </span>

    <span>
      {t.landing.checkout.demoCancellation}
    </span>
  </div>

</div>

        <div className="grid gap-4 mt-10">

          <button
            onClick={() => navigate(-1)}
            className="rounded-2xl bg-indigo-600 py-4 font-semibold flex justify-center gap-2"
          >
            <RotateCcw size={18}/>
           {t.landing.checkout.retryPayment}
          </button>

          <Link
            to="/"
            className="rounded-2xl border border-white/10 py-4 flex justify-center gap-2"
          >
            <Home size={18}/>
           {t.landing.checkout.backHome}
          </Link>

        </div>

      </motion.div>

    </section>
  );
}