import { Check, CheckCheck } from "lucide-react";

function CustomerMessageDeliveryStatus({
  message,
  lang = "en",
}) {
  const delivery =
    message?.delivery ||
    (message?.read ? "read" : "sent");

  // Read / Viewed
  if (delivery === "read") {
    return (
      <span
        className="inline-flex items-center"
        title={lang === "ar" ? "تمت القراءة" : "Read"}
        style={{
          color: "#22c55e",
        }}
      >
        <CheckCheck
          size={13}
          strokeWidth={2.5}
        />
      </span>
    );
  }

  // Delivered
  if (delivery === "delivered") {
    return (
      <span
        className="inline-flex items-center"
        title={
          lang === "ar"
            ? "تم التسليم"
            : "Delivered"
        }
        style={{
          color: "currentColor",
        }}
      >
        <CheckCheck
          size={13}
          strokeWidth={2.5}
        />
      </span>
    );
  }

  // Sent
  return (
    <span
      className="inline-flex items-center"
      title={
        lang === "ar"
          ? "تم الإرسال"
          : "Sent"
      }
    >
      <Check
        size={13}
        strokeWidth={2.5}
      />
    </span>
  );
}

export default CustomerMessageDeliveryStatus;