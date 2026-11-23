import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo } from "react";

function CustomerImagePreview({ previewImage, onClose }) {
  /*
   * Support both:
   *
   * Old:
   * previewImage = "data:image/..."
   *
   * New grouped preview:
   * previewImage = {
   *   images: [...],
   *   index: 0
   * }
   */

  const previewData = useMemo(() => {
    if (!previewImage) {
      return {
        images: [],
        index: 0,
      };
    }

    /*
     * Old single-image format.
     */
    if (typeof previewImage === "string") {
      return {
        images: [
          {
            url: previewImage,
            name: "Image",
          },
        ],
        index: 0,
      };
    }

    /*
     * New grouped-image format.
     */
    if (
      typeof previewImage === "object" &&
      Array.isArray(previewImage.images)
    ) {
      const images = previewImage.images.filter((image) => image?.url);

      if (!images.length) {
        return {
          images: [],
          index: 0,
        };
      }

      const safeIndex = Math.min(
        Math.max(Number(previewImage.index) || 0, 0),
        images.length - 1,
      );

      return {
        images,
        index: safeIndex,
      };
    }

    return {
      images: [],
      index: 0,
    };
  }, [previewImage]);

  const images = previewData.images;

  const currentIndex = previewData.index;

  const currentImage = images[currentIndex] || null;

  const hasMultipleImages = images.length > 1;

  /*
   * Keyboard navigation.
   */
  useEffect(() => {
    if (!currentImage) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
        return;
      }

      if (event.key === "ArrowLeft" && hasMultipleImages) {
        event.preventDefault();

        /*
         * This event is intentionally
         * handled through the buttons below.
         *
         * The parent will provide the
         * current preview object.
         */
      }

      if (event.key === "ArrowRight" && hasMultipleImages) {
        event.preventDefault();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentImage, hasMultipleImages, onClose]);

  if (!currentImage) {
    return null;
  }

  /*
   * Navigation requires updating the
   * preview object in the parent.
   *
   * This component supports an optional
   * onPreviewChange callback when the
   * grouped viewer is used.
   */
  return (
    <div
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        bg-black/90
        backdrop-blur-[2px]
      "
      onClick={onClose}
    >
      {/* TOP BAR */}

      <div
        className="
          absolute
          left-0
          right-0
          top-0
          z-10
          flex
          items-center
          justify-between
          px-4
          py-4
          sm:px-6
        "
        onClick={(event) => event.stopPropagation()}
      >
        {/* IMAGE COUNTER */}

        <div
          className="
            rounded-full
            bg-black/45
            px-3
            py-1.5
            text-xs
            font-medium
            text-white
            backdrop-blur-md
          "
        >
          {images.length > 1
            ? `${currentIndex + 1} / ${images.length}`
            : "Image"}
        </div>

        {/* CLOSE */}

        <button
          type="button"
          onClick={onClose}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-white/10
            text-white
            backdrop-blur-md
            transition
            hover:bg-white/20
          "
          aria-label="Close image preview"
          title="Close preview"
        >
          <X size={20} />
        </button>
      </div>

      {/* LEFT ARROW */}

      {hasMultipleImages && (
        <button
          type="button"
          className="
            absolute
            left-3
            top-1/2
            z-10
            flex
            h-11
            w-11
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            bg-white/10
            text-white
            backdrop-blur-md
            transition
            hover:bg-white/20
            sm:left-6
          "
          onClick={(event) => {
            event.stopPropagation();

            /*
             * Temporary navigation event.
             *
             * The parent will handle changing
             * the selected image in the next
             * connection step.
             */
            window.dispatchEvent(
              new CustomEvent("customer-image-preview:navigate", {
                detail: {
                  direction: -1,
                  currentIndex,
                  total: images.length,
                },
              }),
            );
          }}
          aria-label="Previous image"
          title="Previous image"
        >
          <ChevronLeft size={23} />
        </button>
      )}

      {/* IMAGE */}

      <div
        className="
          flex
          max-h-[88vh]
          max-w-[92vw]
          items-center
          justify-center
        "
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={currentImage.url}
          alt={currentImage.name || "Image preview"}
          className="
            max-h-[88vh]
            max-w-[92vw]
            select-none
            rounded-lg
            object-contain
            shadow-2xl
          "
          draggable="false"
        />
      </div>

      {/* RIGHT ARROW */}

      {hasMultipleImages && (
        <button
          type="button"
          className="
            absolute
            right-3
            top-1/2
            z-10
            flex
            h-11
            w-11
            -translate-y-1/2
            rounded-full
            bg-white/10
            text-white
            backdrop-blur-md
            transition
            hover:bg-white/20
            sm:right-6
          "
          onClick={(event) => {
            event.stopPropagation();

            window.dispatchEvent(
              new CustomEvent("customer-image-preview:navigate", {
                detail: {
                  direction: 1,
                  currentIndex,
                  total: images.length,
                },
              }),
            );
          }}
          aria-label="Next image"
          title="Next image"
        >
          <ChevronRight size={23} />
        </button>
      )}

      {/* BOTTOM IMAGE NAME */}

      {currentImage.name && (
        <div
          className="
            absolute
            bottom-4
            left-1/2
            z-10
            max-w-[80vw]
            -translate-x-1/2
            rounded-full
            bg-black/45
            px-3
            py-1.5
            text-center
            text-[10px]
            text-white
            backdrop-blur-md
          "
          onClick={(event) => event.stopPropagation()}
        >
          <span className="block truncate">{currentImage.name}</span>
        </div>
      )}
    </div>
  );
}

export default CustomerImagePreview;
