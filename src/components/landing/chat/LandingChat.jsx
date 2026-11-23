import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, User, Mail } from "lucide-react";

import useTheme from "../../../hooks/useTheme";
import {
  getContactMessages,
  saveContactMessage,
} from "../../../services/chat/contactMessageService";

const normalizeEmail = (email) => {
  return (email || "").trim().toLowerCase();
};

export default function LandingChat() {
  const { lang, t } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 3. تهيئة Form مباشرة من LocalStorage لتجنب setState داخل useEffect
  const [form, setForm] = useState(() => {
    try {
      const storedVisitor = JSON.parse(
        localStorage.getItem("chatVisitor") || "null",
      );

      return {
        name: storedVisitor?.name || "",
        email: storedVisitor?.email || "",
        message: "",
      };
    } catch {
      return {
        name: "",
        email: "",
        message: "",
      };
    }
  });

  const [errors, setErrors] = useState({});
  const [showEndConfirmation, setShowEndConfirmation] =
  useState(false);

  const [conversation, setConversation] = useState(null);
  const [isLoadingConversation, setIsLoadingConversation] = useState(false);

  const isRtl = lang === "ar";
  const chat = t.landing.chat;

  /*
   * ------------------------------------------------------------
   * Load conversation
   * ------------------------------------------------------------
   */
  const loadConversation = () => {
    const email = normalizeEmail(form.email);

    if (!email) {
      setConversation(null);
      return;
    }

    setIsLoadingConversation(true);

    try {
      const leads = getContactMessages();

      const lead = leads.find((item) => normalizeEmail(item.email) === email);

      setConversation(lead || null);
    } finally {
      setIsLoadingConversation(false);
    }
  };

  /*
   * ------------------------------------------------------------
   * Listen for Dashboard / Admin updates
   * ------------------------------------------------------------
   */
  useEffect(() => {
    const handleContactUpdate = () => {
      const email = normalizeEmail(form.email);

      if (!email) {
        return;
      }

      const leads = getContactMessages();

      const lead = leads.find((item) => normalizeEmail(item.email) === email);

      setConversation(lead || null);
    };

    window.addEventListener("contact-update", handleContactUpdate);

    window.addEventListener("storage", handleContactUpdate);

    return () => {
      window.removeEventListener("contact-update", handleContactUpdate);

      window.removeEventListener("storage", handleContactUpdate);
    };
  }, [form.email]);

  /*
   * ------------------------------------------------------------
   * Update field
   * ------------------------------------------------------------
   */
  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));

    if (field === "email") {
      setConversation(null);
    }
  };

  /*
   * ------------------------------------------------------------
   * Validation
   * ------------------------------------------------------------
   */
  const validateIdentity = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = chat.required;
    }

    if (!form.email.trim()) {
      nextErrors.email = chat.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = chat.invalidEmail;
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const validateMessage = () => {
    const nextErrors = {};

    if (!form.message.trim()) {
      nextErrors.message = chat.required;
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  /*
   * ------------------------------------------------------------
   * Save visitor identity
   * ------------------------------------------------------------
   */
  const saveVisitor = () => {
    localStorage.setItem(
      "chatVisitor",
      JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
      }),
    );
  };

  /*
   * ------------------------------------------------------------
   * Send message
   * ------------------------------------------------------------
   */
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateIdentity()) {
      return;
    }

    if (!validateMessage()) {
      return;
    }

    setIsSubmitting(true);

    try {
      saveContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });

      // 5. حفظ بيانات العميل في chatVisitor
      saveVisitor();

      const leads = getContactMessages();

      const updatedLead = leads.find(
        (item) => normalizeEmail(item.email) === normalizeEmail(form.email),
      );

      setConversation(updatedLead || null);

      setForm((prev) => ({
        ...prev,
        message: "",
      }));

      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
   * ------------------------------------------------------------
   * Close chat
   * ------------------------------------------------------------
   */
  const handleClose = () => {
    setIsOpen(false);
  };

  /*
   * ------------------------------------------------------------
   * Start a new visitor
   * ------------------------------------------------------------
   */
const handleResetVisitor = () => {
  localStorage.removeItem("chatVisitor");

  setConversation(null);

  setForm({
    name: "",
    email: "",
    message: "",
  });

  setErrors({});
  setShowEndConfirmation(false);
};

  const messages = conversation?.messages || [];

  return (
    <div
      className={`fixed bottom-5 z-[100] ${isRtl ? "left-5" : "right-5"}`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            key="chat-window"
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            transition={{
              duration: 0.2,
            }}
            className={`absolute bottom-16 ${
  isRtl ? "left-0" : "right-0"
} w-[calc(100vw-2.5rem)] max-w-[380px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#12141c]`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 p-5 dark:border-white/5 dark:bg-white/[0.02]">
              <div className="min-w-0">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {chat.title}
                </h2>

                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {chat.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label={chat.closeLabel}
                className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-5">
              {!conversation ? (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Name */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {chat.name}
                    </label>

                    <div className="relative">
                      <User
                        size={15}
                        className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${
                          isRtl ? "right-3.5" : "left-3.5"
                        }`}
                      />

                      <input
                        type="text"
                        value={form.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        placeholder={chat.namePlaceholder}
                        autoComplete="name"
                        className={`h-11 w-full rounded-xl border bg-white text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 dark:bg-white/[0.03] dark:text-white ${
                          isRtl ? "pr-10 pl-3" : "pl-10 pr-3"
                        } ${
                          errors.name
                            ? "border-rose-500"
                            : "border-slate-200 dark:border-white/10"
                        }`}
                      />
                    </div>

                    {errors.name && (
                      <p className="mt-1.5 text-[11px] text-rose-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {chat.email}
                    </label>

                    <div className="relative">
                      <Mail
                        size={15}
                        className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${
                          isRtl ? "right-3.5" : "left-3.5"
                        }`}
                      />

                      <input
                        type="email"
                        value={form.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        placeholder={chat.emailPlaceholder}
                        autoComplete="email"
                        className={`h-11 w-full rounded-xl border bg-white text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 dark:bg-white/[0.03] dark:text-white ${
                          isRtl ? "pr-10 pl-3" : "pl-10 pr-3"
                        } ${
                          errors.email
                            ? "border-rose-500"
                            : "border-slate-200 dark:border-white/10"
                        }`}
                      />
                    </div>

                    {errors.email && (
                      <p className="mt-1.5 text-[11px] text-rose-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {chat.message}
                    </label>

                    <textarea
                      value={form.message}
                      onChange={(event) =>
                        updateField("message", event.target.value)
                      }
                      placeholder={chat.messagePlaceholder}
                      rows={4}
                      className={`w-full resize-none rounded-xl border bg-white px-3 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 dark:bg-white/[0.03] dark:text-white ${
                        errors.message
                          ? "border-rose-500"
                          : "border-slate-200 dark:border-white/10"
                      }`}
                    />

                    {errors.message && (
                      <p className="mt-1.5 text-[11px] text-rose-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 text-sm font-bold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send size={15} className={isRtl ? "rotate-180" : ""} />

                    <span>{isSubmitting ? chat.sending : chat.send}</span>
                  </button>
                </form>
              ) : (
                <div className="flex flex-col">
                  {/* Customer identity */}
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-500">
                        <User size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                          {conversation.name}
                        </p>
                        <p className="truncate text-[10px] text-slate-400">
                          {conversation.email}
                        </p>

                        <div className="mt-1 flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span className="text-[9px] font-medium text-emerald-500">
                            {chat.activeConversation}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowEndConfirmation(true)}
                      className="shrink-0 text-[10px] font-semibold text-slate-400 transition-colors hover:text-indigo-500"
                    >
                      {chat.endConversation}
                    </button>
                  </div>

                  {/* Messages */}
                  <div className="max-h-[300px] min-h-[220px] space-y-3 overflow-y-auto px-1 py-2 custom-scrollbar">
                    {isLoadingConversation ? (
                      <div className="flex min-h-[180px] items-center justify-center text-xs text-slate-400">
                        {chat.sending}
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="flex min-h-[180px] items-center justify-center text-xs text-slate-400">
                        {chat.subtitle}
                      </div>
                    ) : (
                      messages.map((message) => {
                        const isCustomer =
                          message.sender === "lead" ||
                          message.sender === "customer";

                        return (
                          <div
                            key={message.id}
                            className={`flex ${
                              isCustomer ? "justify-end" : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 ${
                                isCustomer
                                  ? "rounded-br-md bg-indigo-600 text-white"
                                  : "rounded-bl-md border border-slate-200 bg-slate-50 text-slate-800 dark:border-white/5 dark:bg-white/[0.04] dark:text-slate-200"
                              }`}
                            >
                              <p className="whitespace-pre-wrap text-xs leading-relaxed">
                                {message.text}
                              </p>

                              {message.createdAt && (
                                <p
                                  className={`mt-1.5 text-[9px] ${
                                    isCustomer
                                      ? "text-indigo-200"
                                      : "text-slate-400"
                                  }`}
                                >
                                  {new Date(message.createdAt).toLocaleString(
                                    lang === "ar" ? "ar-EG" : "en-US",
                                    {
                                      dateStyle: "short",
                                      timeStyle: "short",
                                    },
                                  )}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Reply form */}
                  <form
                    onSubmit={handleSubmit}
                    className="mt-4 flex items-end gap-2 border-t border-slate-100 pt-4 dark:border-white/5"
                    noValidate
                  >
                    <div className="flex-1">
                      <textarea
                        value={form.message}
                        onChange={(event) =>
                          updateField("message", event.target.value)
                        }
                        placeholder={chat.messagePlaceholder}
                        rows={2}
                        className={`w-full resize-none rounded-xl border bg-white px-3 py-2.5 text-xs text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 dark:bg-white/[0.03] dark:text-white ${
                          errors.message
                            ? "border-rose-500"
                            : "border-slate-200 dark:border-white/10"
                        }`}
                      />

                      {errors.message && (
                        <p className="mt-1 text-[10px] text-rose-500">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-label={chat.send}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send size={14} className={isRtl ? "rotate-180" : ""} />
                    </button>
                  </form>
                </div>
              )}
            </div>
            <AnimatePresence>
  {showEndConfirmation && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-20 flex items-center justify-center bg-slate-900/30 p-5 backdrop-blur-sm"
    >
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
          y: 8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          scale: 0.95,
          y: 8,
        }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-[300px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-[#181b25]"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
          <X size={20} />
        </div>

        <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
          {chat.endConversationTitle}
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {chat.endConversationMessage}
        </p>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={() => setShowEndConfirmation(false)}
            className="flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
          >
            {chat.cancel}
          </button>

          <button
            type="button"
            onClick={handleResetVisitor}
            className="flex-1 rounded-xl bg-rose-600 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-rose-700"
          >
            {chat.confirmEndConversation}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => {
          // 4. استدعاء loadConversation عند فتح النافذة
          if (!isOpen) {
            loadConversation();
          }
          setIsOpen((prev) => !prev);
        }}
        aria-label={isOpen ? chat.closeLabel : chat.openLabel}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-700"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{
                opacity: 0,
                rotate: -45,
              }}
              animate={{
                opacity: 1,
                rotate: 0,
              }}
              exit={{
                opacity: 0,
                rotate: 45,
              }}
            >
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
              }}
            >
              <MessageCircle size={22} />
            </motion.span>
          )}
        </AnimatePresence>
        
      </motion.button>
    </div>
  );
}
