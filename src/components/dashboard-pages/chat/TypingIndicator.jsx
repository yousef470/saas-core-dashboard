import { motion } from "framer-motion";

function TypingIndicator({
  visible = false,
  lang = "en",
}) {
  if (!visible) {
    return null;
  }

  const isArabic =
    lang === "ar";

  return (
    <div
      className="
        flex
        w-full
        items-center
        px-0
        pb-2
        pt-1
      "
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 4,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="
          inline-flex
          items-center
          gap-2
          rounded-2xl
          border
          px-3
          py-2
          shadow-sm
        "
        style={{
          background:
            "var(--bg-main)",
          borderColor:
            "var(--border)",
        }}
      >
        <div className="
          flex
          items-center
          gap-1
        ">
          {[0, 1, 2].map(
            (index) => (
              <motion.span
                key={index}
                animate={{
                  y: [0, -3, 0],
                  opacity: [
                    0.45,
                    1,
                    0.45,
                  ],
                }}
                transition={{
                  duration: 0.9,
                  repeat:
                    Infinity,
                  ease:
                    "easeInOut",
                  delay:
                    index * 0.15,
                }}
                className="
                  h-1.5
                  w-1.5
                  rounded-full
                "
                style={{
                  background:
                    "var(--primary-color)",
                }}
              />
            ),
          )}
        </div>

        <span
          className="
            text-[11px]
            font-medium
          "
          style={{
            color:
              "var(--text-muted)",
          }}
        >
          {isArabic
            ? "يكتب الآن..."
            : "Typing..."}
        </span>
      </motion.div>
    </div>
  );
}

export default TypingIndicator;