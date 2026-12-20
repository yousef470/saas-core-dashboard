import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

import { Mail } from "lucide-react";

import useFooter from "../../../hooks/useFooter";
import useTheme from "../../../hooks/useTheme";

export default function Footer() {
  const { footer } = useFooter();
  const { lang } = useTheme();

  if (!footer?.enabled) {
    return null;
  }

  const language = lang === "ar" ? "ar" : "en";

  return (
    <footer
      dir={language === "ar" ? "rtl" : "ltr"}
      className="border-t border-slate-200 bg-slate-50 transition-colors dark:border-white/10 dark:bg-[#040812]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-5 lg:gap-10 xl:gap-14">

          {/* Brand */}
          <div className="min-w-0">
            <h2 className="break-words text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
              {footer.brandName?.[language] ||
                footer.brandName?.en ||
                ""}
            </h2>

            <p className="mt-4 break-words text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base dark:text-slate-400">
              {footer.description?.[language] ||
                footer.description?.en ||
                ""}
            </p>
          </div>

          {/* Columns */}
          {footer.columns?.map((column) => (
            <div key={column.id} className="min-w-0">
              <h3 className="mb-4 break-words text-sm font-semibold text-slate-900 sm:mb-5 sm:text-base dark:text-white">
                {column.title?.[language] ||
                  column.title?.en ||
                  ""}
              </h3>

              <ul className="space-y-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                {column.links?.map((link, index) => (
                  <li key={`${column.id}-${index}`}>
                    <a
                      href={link.href}
                      className="break-words transition-colors hover:text-indigo-600 dark:hover:text-white"
                    >
                      {link.label?.[language] ||
                        link.label?.en ||
                        ""}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div className="min-w-0">
            <h3 className="mb-4 text-sm font-semibold text-slate-900 sm:mb-5 sm:text-base dark:text-white">
              {language === "ar"
                ? "تواصل معنا"
                : "Connect"}
            </h3>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              {footer.social?.github && (
                <a
                  href={footer.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 transition-all hover:border-indigo-600 hover:bg-indigo-600 hover:text-white dark:border-transparent dark:bg-[#111827] dark:text-white dark:hover:bg-indigo-600"
                >
                  <FaGithub size={20} />
                </a>
              )}

              {footer.social?.twitter && (
                <a
                  href={footer.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 transition-all hover:border-indigo-600 hover:bg-indigo-600 hover:text-white dark:border-transparent dark:bg-[#111827] dark:text-white dark:hover:bg-indigo-600"
                >
                  <FaXTwitter size={20} />
                </a>
              )}

              {footer.social?.linkedin && (
                <a
                  href={footer.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 transition-all hover:border-indigo-600 hover:bg-indigo-600 hover:text-white dark:border-transparent dark:bg-[#111827] dark:text-white dark:hover:bg-indigo-600"
                >
                  <FaLinkedin size={20} />
                </a>
              )}

              <a
                href="mailto:"
                className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 transition-all hover:border-indigo-600 hover:bg-indigo-600 hover:text-white dark:border-transparent dark:bg-[#111827] dark:text-white dark:hover:bg-indigo-600"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center gap-5 border-t border-slate-200 pt-7 text-center sm:mt-14 sm:pt-8 lg:mt-16 lg:flex-row lg:justify-between lg:text-start dark:border-white/10">
          <p className="break-words text-xs leading-6 text-slate-600 sm:text-sm dark:text-slate-500">
            {footer.copyright?.[language] ||
              footer.copyright?.en ||
              ""}
          </p>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs text-slate-600 sm:gap-x-6 sm:text-sm lg:justify-end dark:text-slate-500">
            <a
              href="#"
              className="transition-colors hover:text-indigo-600 dark:hover:text-white"
            >
              {footer.legal?.privacy?.[language] ||
                footer.legal?.privacy?.en ||
                ""}
            </a>

            <a
              href="#"
              className="transition-colors hover:text-indigo-600 dark:hover:text-white"
            >
              {footer.legal?.terms?.[language] ||
                footer.legal?.terms?.en ||
                ""}
            </a>

            <a
              href="#"
              className="transition-colors hover:text-indigo-600 dark:hover:text-white"
            >
              {footer.legal?.license?.[language] ||
                footer.legal?.license?.en ||
                ""}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}