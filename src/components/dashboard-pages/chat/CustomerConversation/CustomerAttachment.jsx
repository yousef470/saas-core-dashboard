import {
  File,
  FileText,
  MapPin,
  ExternalLink,
} from "lucide-react";

function formatFileSize(size) {
  if (!size || Number.isNaN(Number(size))) {
    return "";
  }

  const sizeInMB =
    Number(size) / 1024 / 1024;

  if (sizeInMB < 1) {
    return `${(
      Number(size) / 1024
    ).toFixed(1)} KB`;
  }

  return `${sizeInMB.toFixed(
    2,
  )} MB`;
}

function CustomerAttachment({
  message,
  isMe,
}) {
  if (!message?.type) {
    return null;
  }

  /*
   * IMAGE
   *
   * Images are now handled directly
   * by CustomerMessageBubble.
   *
   * This includes:
   * - single image
   * - grouped images
   *
   * Keeping image rendering here would
   * cause the image to appear twice.
   */
  if (message.type === "image") {
    return null;
  }

  /* ---------------------------------------------------------
   * FILE
   * --------------------------------------------------------- */

  if (message.type === "file") {
    const fileUrl =
      message.attachment?.url;

    const fileName =
      message.attachment?.name ||
      "File";

    const mimeType =
      message.attachment?.mimeType ||
      "";

    const isTextFile =
      mimeType.startsWith(
        "text/",
      ) ||
      /\.(txt|csv|json|xml|md)$/i.test(
        fileName,
      );

    return (
      <a
        href={fileUrl || "#"}
        target={
          fileUrl
            ? "_blank"
            : undefined
        }
        rel={
          fileUrl
            ? "noreferrer"
            : undefined
        }
        className={`
          mt-2
          flex
          w-[240px]
          max-w-full
          items-center
          gap-2.5
          rounded-xl
          border
          p-2.5
          transition-colors
          ${
            isMe
              ? "border-indigo-400/40 bg-indigo-500/70 hover:bg-indigo-500"
              : "border-slate-200 bg-white/70 hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:hover:bg-slate-900"
          }
        `}
      >
        {/* FILE ICON */}

        <div
          className={`
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-lg
            ${
              isMe
                ? "bg-white/15 text-white"
                : "bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
            }
          `}
        >
          {isTextFile ? (
            <FileText size={16} />
          ) : (
            <File size={16} />
          )}
        </div>

        {/* FILE INFO */}

        <div className="min-w-0 flex-1">
          <p
            className={`
              truncate
              text-[11px]
              font-semibold
              ${
                isMe
                  ? "text-white"
                  : "text-slate-700 dark:text-slate-200"
              }
            `}
          >
            {fileName}
          </p>

          {message.attachment?.size ? (
            <p
              className={`
                mt-0.5
                text-[9px]
                ${
                  isMe
                    ? "text-indigo-100"
                    : "text-slate-400 dark:text-slate-500"
                }
              `}
            >
              {formatFileSize(
                message.attachment.size,
              )}
            </p>
          ) : null}
        </div>

        {/* OPEN FILE */}

        {fileUrl && (
          <ExternalLink
            size={13}
            className={`
              shrink-0
              ${
                isMe
                  ? "text-indigo-100"
                  : "text-slate-400 dark:text-slate-500"
              }
            `}
          />
        )}
      </a>
    );
  }

  /* ---------------------------------------------------------
   * LOCATION
   * --------------------------------------------------------- */

  if (
    message.type ===
    "location"
  ) {
    const latitude =
      message.location
        ?.latitude;

    const longitude =
      message.location
        ?.longitude;

    if (
      latitude === undefined ||
      longitude === undefined
    ) {
      return null;
    }

    const mapsUrl =
      `https://www.google.com/maps?q=${latitude},${longitude}`;

    return (
      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className={`
          mt-2
          block
          w-[240px]
          max-w-full
          rounded-xl
          border
          p-2.5
          transition-colors
          ${
            isMe
              ? "border-indigo-400/40 bg-indigo-500/70 hover:bg-indigo-500"
              : "border-slate-200 bg-white/70 hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:hover:bg-slate-900"
          }
        `}
      >
        <div className="flex items-center gap-2.5">
          {/* LOCATION ICON */}

          <div
            className={`
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center
              rounded-lg
              ${
                isMe
                  ? "bg-white/15 text-white"
                  : "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
              }
            `}
          >
            <MapPin size={17} />
          </div>

          {/* LOCATION INFO */}

          <div className="min-w-0 flex-1">
            <p
              className={`
                text-[11px]
                font-semibold
                ${
                  isMe
                    ? "text-white"
                    : "text-slate-700 dark:text-slate-200"
                }
              `}
            >
              {message.location?.name ||
                "Current location"}
            </p>

            <p
              className={`
                mt-0.5
                text-[9px]
                ${
                  isMe
                    ? "text-indigo-100"
                    : "text-slate-400 dark:text-slate-500"
                }
              `}
            >
              {Number(
                latitude,
              ).toFixed(5)}
              ,{" "}
              {Number(
                longitude,
              ).toFixed(5)}
            </p>
          </div>

          {/* OPEN MAP */}

          <ExternalLink
            size={13}
            className={`
              shrink-0
              ${
                isMe
                  ? "text-indigo-100"
                  : "text-slate-400 dark:text-slate-500"
              }
            `}
          />
        </div>
      </a>
    );
  }

  return null;
}

export default CustomerAttachment;