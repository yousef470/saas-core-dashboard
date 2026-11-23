import { useState } from "react";
import { motion } from "framer-motion";

import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";

import BillingHeader from "../components/dashboard-pages/billing/BillingHeader";
import BillingOverview from "../components/dashboard-pages/billing/BillingOverview";
import BillingGoals from "../components/dashboard-pages/billing/BillingGoals";
import BillingMetrics from "../components/dashboard-pages/billing/BillingMetrics";
import BillingHistory from "../components/dashboard-pages/billing/BillingHistory";

import BillingCardModal from "../components/dashboard-pages/billing/BillingCardModal";
import WithdrawModal from "../components/dashboard-pages/billing/WithdrawModal";

import { getRevenueStats } from "../services/crmService";
import { getOrders } from "../services/orderService";

import {
  getBusinessGoals,
  saveBusinessGoals,
} from "../services/settingsService";

import {
  getWithdrawals,
  addWithdrawal,
  getTotalWithdrawals,
} from "../services/billingService";

import { mockAdminDashboardData } from "../data/mockAdminDashboardData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 },
  },
};

function Billing() {
  const { lang, t } = useTheme();
  const { user, users, isGuest } = useAuth();

  const isGuestAdmin =
    isGuest && user?.accountType === "owner" && user?.isDemo === true;

  // =========================================
  // DATA SOURCES
  // =========================================

  const sourceData = isGuestAdmin
    ? mockAdminDashboardData
    : null;

  const billingUsers = isGuestAdmin
    ? sourceData.employees
    : users || [];

  const billingOrders = isGuestAdmin
    ? sourceData.orders
    : getOrders() || [];

  const billingCustomers = isGuestAdmin
    ? sourceData.customers
    : null;

  // =========================================
  // BUSINESS GOALS
  // =========================================

  const [goals, setGoals] = useState(() =>
    isGuestAdmin
      ? { ...sourceData.businessGoals }
      : getBusinessGoals(),
  );

  const handleSaveGoals = () => {
    if (isGuestAdmin) {
      setGoals({ ...goals });
      return;
    }

    saveBusinessGoals(goals);
    window.dispatchEvent(new Event("goalsUpdated"));
  };

  // =========================================
  // USERS / EMPLOYEES
  // =========================================

  const activeStaffOnly = (billingUsers || []).filter(
    (u) =>
      u.status === "Active" &&
      u.role?.toLowerCase() !== "owner",
  );

  // =========================================
  // MODALS
  // =========================================

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] =
    useState(false);

  // =========================================
  // WITHDRAWALS
  // =========================================

  const [withdrawals, setWithdrawals] = useState(() =>
    isGuestAdmin
      ? [...sourceData.withdrawals]
      : getWithdrawals(),
  );

  // =========================================
  // MERCHANT CARD
  // =========================================

  const [cardInfo, setCardInfo] = useState(() => {
    if (isGuestAdmin) {
      return { ...sourceData.merchantCard };
    }

    const savedCard = localStorage.getItem("saas_merchant_card");

    return savedCard
      ? JSON.parse(savedCard)
      : {
          number: "4242 4242 4242 4242",
          expiry: "12/28",
        };
  });

  const [inputNumber, setInputNumber] = useState("");
  const [inputExpiry, setInputExpiry] = useState("");

  // =========================================
  // CARD HANDLERS
  // =========================================

  const handleOpenModal = () => {
    setInputNumber(cardInfo.number);
    setInputExpiry(cardInfo.expiry);
    setIsModalOpen(true);
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    let formattedValue = value.match(/.{1,4}/g)?.join(" ") || "";

    setInputNumber(formattedValue);
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
    }

    setInputExpiry(value);
  };

  const handleSaveCard = (e) => {
    e.preventDefault();

    if (!inputNumber || !inputExpiry) return;

    const newCard = {
      ...cardInfo,
      number: inputNumber,
      expiry: inputExpiry,
    };

    setCardInfo(newCard);

    // Guest changes stay in memory only.
    if (!isGuestAdmin) {
      localStorage.setItem(
        "saas_merchant_card",
        JSON.stringify(newCard),
      );
    }

    setIsModalOpen(false);
    setInputNumber("");
    setInputExpiry("");
  };

  // =========================================
  // REVENUE DATA
  // =========================================

  const crmStats = isGuestAdmin
    ? {
        customers: billingCustomers,
        totalRevenue: billingCustomers
          .filter(
            (customer) =>
              String(customer.status).toLowerCase() === "active",
          )
          .reduce(
            (sum, customer) => sum + Number(customer.revenue || 0),
            0,
          ),
        pendingRevenue: billingCustomers
          .filter(
            (customer) =>
              String(customer.status).toLowerCase() === "pending",
          )
          .reduce(
            (sum, customer) => sum + Number(customer.revenue || 0),
            0,
          ),
        activeCustomers: billingCustomers.filter(
          (customer) =>
            String(customer.status).toLowerCase() === "active",
        ).length,
        totalCustomers: billingCustomers.length,
      }
    : getRevenueStats() || {
        customers: [],
        totalRevenue: 0,
        pendingRevenue: 0,
        activeCustomers: 0,
        totalCustomers: 0,
      };

  const allOrders = billingOrders;

  const completedOrders = allOrders.filter(
    (order) => order.status === "Completed",
  );

  const pendingOrders = allOrders.filter(
    (order) => order.status === "Pending",
  );

  // =========================================
  // AMOUNT HELPERS
  // =========================================

  const cleanAmount = (val) => {
    if (val === null || val === undefined || val === "") {
      return 0;
    }

    if (typeof val === "number") {
      return val;
    }

    return Number(String(val).replace(/[^0-9.-]/g, "")) || 0;
  };

  const isSubscriptionOrder = (order) =>
    String(order?.subscriptionStatus || "").toLowerCase() === "paid";

  // =========================================
  // REVENUE CALCULATIONS
  // =========================================

  const subscriptionOrders = completedOrders.filter(
    isSubscriptionOrder,
  );

  const productOrders = completedOrders.filter(
    (order) => !isSubscriptionOrder(order),
  );

  const pendingSubscriptionOrders = pendingOrders.filter(
    isSubscriptionOrder,
  );

  const pendingProductOrders = pendingOrders.filter(
    (order) => !isSubscriptionOrder(order),
  );

  const subscriptionRevenue = subscriptionOrders.reduce(
    (sum, order) => sum + cleanAmount(order.total),
    0,
  );

  const productsRevenue = productOrders.reduce(
    (sum, order) => sum + cleanAmount(order.total),
    0,
  );

  const pendingSubscriptionRevenue =
    pendingSubscriptionOrders.reduce(
      (sum, order) => sum + cleanAmount(order.total),
      0,
    );

  const productsPending = pendingProductOrders.reduce(
    (sum, order) => sum + cleanAmount(order.total),
    0,
  );

  const pendingRevenue =
    pendingSubscriptionRevenue + productsPending;

  const grossIncome =
    subscriptionRevenue + productsRevenue;

  // =========================================
  // PAYROLL
  // =========================================

  const totalPayrollExpenses = activeStaffOnly.reduce(
    (acc, curr) => {
      const base = Number(curr.baseSalary || curr.salary || 0);
      const allow = Number(curr.allowances || 0);
      const deduct = Number(curr.deductions || 0);

      return acc + base + allow - deduct;
    },
    0,
  );

  const netAvailable = grossIncome - totalPayrollExpenses;

  const revenue = {
    subscriptions: subscriptionRevenue,
    products: productsRevenue,
    payrollExpenses: totalPayrollExpenses,
    pending: pendingRevenue,
    available: netAvailable >= 0 ? netAvailable : 0,
  };

  // =========================================
  // WITHDRAWAL BALANCE
  // =========================================

  const totalWithdrawn = isGuestAdmin
    ? withdrawals
        .filter(
          (withdrawal) => withdrawal.status === "Completed",
        )
        .reduce(
          (sum, withdrawal) =>
            sum + Number(withdrawal.amount || 0),
          0,
        )
    : getTotalWithdrawals();

  const withdrawableBalance = Math.max(
    0,
    revenue.available - totalWithdrawn,
  );

  // =========================================
  // WITHDRAW HANDLER
  // =========================================

  const handleWithdraw = ({ amount, method }) => {
    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      return;
    }

    if (numericAmount > withdrawableBalance) {
      return;
    }

    const now = new Date().toISOString();

    const withdrawalData = {
      amount: numericAmount,
      method,
      status: "Completed",
      date: now,
      createdAt: now,
    };

    let withdrawal;

    if (isGuestAdmin) {
      withdrawal = {
        ...withdrawalData,
        id: `guest-withdrawal-${Date.now()}`,
        referenceId: `GUEST-WD-${Date.now()}`,
      };
    } else {
      withdrawal = addWithdrawal(withdrawalData);
    }

    setWithdrawals((current) => [
      withdrawal,
      ...current,
    ]);

    setIsWithdrawModalOpen(false);
  };

  // =========================================
  // CUSTOMER NAME
  // =========================================

  const getCustomerName = (customer) => {
    if (!customer) return "Walk-in Customer";

    if (typeof customer === "string") {
      return customer;
    }

    if (typeof customer === "object") {
      return (
        customer.fullName ||
        customer.name ||
        customer.email ||
        "Walk-in Customer"
      );
    }

    return "Walk-in Customer";
  };

  // =========================================
  // ORDER INVOICES
  // =========================================

  const orderInvoices = allOrders.map((o) => ({
    id: o.invoiceId || o.id || `ORD-${o.orderNumber}`,

    customer: getCustomerName(o.customer),

    type: t.billingPage.productSale,

    date:
      o.date ||
      (o.createdAt
        ? new Date(o.createdAt).toLocaleDateString(
            lang === "ar" ? "ar-EG" : "en-US",
          )
        : "May 1, 2026"),

    rawDate: o.createdAt
      ? new Date(o.createdAt)
      : new Date(),

    amount: cleanAmount(o.total),

    txType: "Income",

    paymentMethod: o.paymentMethod || "card",

    transactionId: o.transactionId || "-",

    orderId: o.orderId || o.id || "-",

    status:
      o.status === "Completed"
        ? "Paid"
        : o.status === "Pending"
          ? "Pending"
          : "Cancelled",
  }));

  // =========================================
  // PAYROLL INVOICES
  // =========================================

  const payrollInvoices = activeStaffOnly
    .filter(
      (u) =>
        u.baseSalary ||
        u.salary ||
        u.allowances,
    )
    .map((u) => {
      const netSalary =
        Number(u.baseSalary || u.salary || 0) +
        Number(u.allowances || 0) -
        Number(u.deductions || 0);

      return {
        id: `PAY-${u.id}-${new Date().getMonth() + 1}`,
        customer: u.name,
        type: t.billingPage.staffPayroll,

        date: new Date().toLocaleDateString(
          lang === "ar" ? "ar-EG" : "en-US",
          {
            month: "short",
            day: "numeric",
            year: "numeric",
          },
        ),

        rawDate: new Date(),
        amount: netSalary,
        txType: "Expense",
        status: "Paid",
      };
    });

  // =========================================
  // WITHDRAWAL INVOICES
  // =========================================

  const withdrawalInvoices = withdrawals.map((withdrawal) => ({
    id: withdrawal.referenceId || withdrawal.id,

    customer:
      t.billingPage.merchantAccount || "Merchant Account",

    type: t.billingPage.withdrawal || "Withdrawal",

    date: withdrawal.date
      ? new Date(withdrawal.date).toLocaleDateString(
          lang === "ar" ? "ar-EG" : "en-US",
          {
            month: "short",
            day: "numeric",
            year: "numeric",
          },
        )
      : new Date().toLocaleDateString(
          lang === "ar" ? "ar-EG" : "en-US",
          {
            month: "short",
            day: "numeric",
            year: "numeric",
          },
        ),

    rawDate: withdrawal.date
      ? new Date(withdrawal.date)
      : new Date(),

    amount: Number(withdrawal.amount || 0),

    txType: "Expense",

    paymentMethod: withdrawal.method || "merchant-account",

    transactionId:
      withdrawal.referenceId ||
      withdrawal.id ||
      "-",

    status:
      withdrawal.status === "Completed"
        ? "Paid"
        : withdrawal.status === "Pending"
          ? "Pending"
          : "Cancelled",
  }));

  // =========================================
  // COMBINE INVOICES
  // =========================================

  const dynamicInvoices = [
    ...orderInvoices,
    ...payrollInvoices,
    ...withdrawalInvoices,
  ]
    .reduce((unique, invoice) => {
      const existingIndex = unique.findIndex(
        (item) => item.id === invoice.id,
      );

      if (existingIndex === -1) {
        unique.push(invoice);
      } else if (
        invoice.rawDate > unique[existingIndex].rawDate
      ) {
        unique[existingIndex] = invoice;
      }

      return unique;
    }, [])
    .sort((a, b) => b.rawDate - a.rawDate);

  // =========================================
  // STATUS STYLE
  // =========================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "Paid":
        return "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.05)]";

      case "Pending":
        return "bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-[0_0_12px_rgba(245,158,11,0.05)]";

      default:
        return "bg-rose-500/10 text-rose-500 border border-rose-500/20 shadow-[0_0_12px_rgba(239,68,68,0.05)]";
    }
  };

  // =========================================
  // CARD DISPLAY
  // =========================================

  const formatCardDisplay = (num) => {
    const clean = String(num || "").replace(/\s+/g, "");

    if (clean.length <= 4) return clean;

    const lastFour = clean.slice(-4);

    return `•••• •••• •••• ${lastFour}`;
  };

  // =========================================
  // RENDER
  // =========================================

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`space-y-8 max-w-[1600px] mx-auto px-1 ${
        lang === "ar" ? "text-right" : "text-left"
      }`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <BillingHeader t={t} />

      <BillingOverview
        t={t}
        crmStats={crmStats}
        activeStaffOnly={activeStaffOnly}
        cardInfo={cardInfo}
        formatCardDisplay={formatCardDisplay}
        handleOpenModal={handleOpenModal}
        itemVariants={itemVariants}
      />

      <BillingGoals
        t={t}
        goals={goals}
        setGoals={setGoals}
        handleSaveGoals={handleSaveGoals}
      />

      <BillingMetrics
        t={t}
        revenue={{
          ...revenue,
          available: withdrawableBalance,
        }}
        itemVariants={itemVariants}
        onWithdraw={() => setIsWithdrawModalOpen(true)}
      />

      <BillingHistory
        t={t}
        lang={lang}
        dynamicInvoices={dynamicInvoices}
        getStatusStyle={getStatusStyle}
        itemVariants={itemVariants}
      />

      <BillingCardModal
        t={t}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        inputNumber={inputNumber}
        inputExpiry={inputExpiry}
        handleCardNumberChange={handleCardNumberChange}
        handleExpiryChange={handleExpiryChange}
        handleSaveCard={handleSaveCard}
      />

      <WithdrawModal
        t={t}
        lang={lang}
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        availableBalance={withdrawableBalance}
        cardInfo={cardInfo}
        onConfirm={handleWithdraw}
      />
    </motion.div>
  );
}

export default Billing;