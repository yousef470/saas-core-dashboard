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
    <footer className="bg-slate-50 border-t border-slate-200 dark:bg-[#040812] dark:border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-5 gap-14">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
              {footer.brandName?.[language] ||
                footer.brandName?.en ||
                ""}
            </h2>

            <p className="mt-5 text-slate-600 dark:text-slate-400 leading-7">
              {footer.description?.[language] ||
                footer.description?.en ||
                ""}
            </p>
          </div>

          {/* Columns */}
          {footer.columns?.map((column) => (
            <div key={column.id}>

              <h3 className="text-slate-900 dark:text-white font-semibold mb-5">
                {column.title?.[language] ||
                  column.title?.en ||
                  ""}
              </h3>

              <ul className="space-y-3 text-slate-600 dark:text-slate-400">

                {column.links?.map((link, index) => (
                  <li
                    key={`${column.id}-${index}`}
                  >
                    <a
                      href={link.href}
                      className="hover:text-indigo-600 dark:hover:text-white transition-colors"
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
          <div>

            <h3 className="text-slate-900 dark:text-white font-semibold mb-5">
              {language === "ar"
                ? "تواصل معنا"
                : "Connect"}
            </h3>

            <div className="flex gap-4">

              {footer.social?.github && (
                <a
                  href={footer.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:bg-[#111827] dark:border-transparent dark:text-white dark:hover:bg-indigo-600 transition-all"
                >
                  <FaGithub size={20} />
                </a>
              )}

              {footer.social?.twitter && (
                <a
                  href={footer.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:bg-[#111827] dark:border-transparent dark:text-white dark:hover:bg-indigo-600 transition-all"
                >
                  <FaXTwitter size={20} />
                </a>
              )}

              {footer.social?.linkedin && (
                <a
                  href={footer.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:bg-[#111827] dark:border-transparent dark:text-white dark:hover:bg-indigo-600 transition-all"
                >
                  <FaLinkedin size={20} />
                </a>
              )}

              <a
                href="mailto:"
                className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:bg-[#111827] dark:border-transparent dark:text-white dark:hover:bg-indigo-600 transition-all"
              >
                <Mail size={20} />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col lg:flex-row justify-between items-center gap-5">

          <p className="text-slate-600 dark:text-slate-500">
            {footer.copyright?.[language] ||
              footer.copyright?.en ||
              ""}
          </p>

          <div className="flex gap-6 text-slate-600 dark:text-slate-500 text-sm">

            <a
              href="#"
              className="hover:text-indigo-600 dark:hover:text-white transition-colors"
            >
              {footer.legal?.privacy?.[language] ||
                footer.legal?.privacy?.en ||
                ""}
            </a>

            <a
              href="#"
              className="hover:text-indigo-600 dark:hover:text-white transition-colors"
            >
              {footer.legal?.terms?.[language] ||
                footer.legal?.terms?.en ||
                ""}
            </a>

            <a
              href="#"
              className="hover:text-indigo-600 dark:hover:text-white transition-colors"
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