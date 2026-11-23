import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

import { Mail } from "lucide-react";
import useFooter from "../../../hooks/useFooter";

export default function Footer() {
  const { footer } = useFooter();

  if (!footer?.enabled) {
    return null;
  }

  return (
    <footer className="bg-[#040812] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 gap-14">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-black text-white">
              {footer.brandName}
            </h2>

            <p className="mt-5 text-slate-400 leading-7">
              {footer.description}
            </p>
          </div>

          {/* Dynamic Columns */}
          {footer.columns?.map((column) => (
            <div key={column.id}>
              <h3 className="text-white font-semibold mb-5">
                {column.title}
              </h3>

              <ul className="space-y-3 text-slate-400">
                {column.links?.map((link) => (
                  <li key={`${column.id}-${link.label}`}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Connect
            </h3>

            <div className="flex gap-4">

              {footer.social?.github && (
                <a
                  href={footer.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#111827] hover:bg-indigo-600 transition-all"
                >
                  <FaGithub size={20} />
                </a>
              )}

              {footer.social?.twitter && (
                <a
                  href={footer.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#111827] hover:bg-indigo-600 transition-all"
                >
                  <FaXTwitter size={20} />
                </a>
              )}

              {footer.social?.linkedin && (
                <a
                  href={footer.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#111827] hover:bg-indigo-600 transition-all"
                >
                  <FaLinkedin size={20} />
                </a>
              )}

              <a
                href="mailto:"
                className="p-3 rounded-xl bg-[#111827] hover:bg-indigo-600 transition-all"
              >
                <Mail size={20} />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-5">

          <p className="text-slate-500">
            {footer.copyright}
          </p>

          <div className="flex gap-6 text-slate-500 text-sm">
            <a href="#" className="hover:text-white transition">
              Privacy
            </a>

            <a href="#" className="hover:text-white transition">
              Terms
            </a>

            <a href="#" className="hover:text-white transition">
              License
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}