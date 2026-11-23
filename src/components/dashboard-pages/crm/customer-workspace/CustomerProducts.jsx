import { Package, ShoppingBag } from "lucide-react";

export default function CustomerProducts({
  customerProducts,
  lang,
  onRecordSale,
}) {
  const isArabic = lang === "ar";

  return (
    <div
      className="
        w-full
        rounded-2xl sm:rounded-3xl
        border
        border-slate-200/80
        dark:border-slate-800
        bg-white
        dark:bg-slate-900
        shadow-sm
        dark:shadow-none
        overflow-hidden
      "
    >
      {/* Header */}
      <div
        className="
          px-5 sm:px-6
          py-5
          border-b
          border-slate-200/80
          dark:border-slate-800
        "
      >
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2
              className="
                text-base sm:text-lg
                font-semibold
                text-slate-900
                dark:text-white
              "
            >
              {isArabic
                ? "منتجات العميل"
                : "Customer Products"}
            </h2>

            <p
              className="
                mt-1
                text-sm
                text-slate-500
                dark:text-slate-400
              "
            >
              {isArabic
                ? "المنتجات المرتبطة بهذا العميل."
                : "Products associated with this customer."}
            </p>
          </div>

          <span
            className="
              shrink-0
              min-w-8
              h-8
              px-2.5
              rounded-xl
              inline-flex
              items-center
              justify-center
              bg-indigo-50
              dark:bg-indigo-500/10
              text-indigo-600
              dark:text-indigo-400
              text-xs
              font-semibold
            "
          >
            {customerProducts.length}
          </span>
        </div>
      </div>

      {/* Empty State */}
      {customerProducts.length === 0 ? (
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            min-h-[280px]
            px-6
            py-10
            text-center
          "
        >
          <div
            className="
              w-14
              h-14
              rounded-2xl
              bg-slate-100
              dark:bg-slate-800
              flex
              items-center
              justify-center
            "
          >
            <Package
              size={24}
              className="
                text-slate-400
                dark:text-slate-500
              "
            />
          </div>

          <h3
            className="
              mt-4
              font-semibold
              text-slate-900
              dark:text-white
            "
          >
            {isArabic
              ? "لا توجد منتجات"
              : "No products yet"}
          </h3>

          <p
            className="
              max-w-md
              mt-2
              text-sm
              leading-6
              text-slate-500
              dark:text-slate-400
            "
          >
            {isArabic
              ? "لم تتم إضافة أي منتجات لهذا العميل حتى الآن."
              : "No products have been added for this customer yet."}
          </p>
        </div>
      ) : (
        <div
          className="
            divide-y
            divide-slate-200/80
            dark:divide-slate-800
          "
        >
          {customerProducts.map((product) => {
            const stock = Number(product.stock || 0);
            const isOutOfStock = stock <= 0;

            return (
              <div
                key={product.id}
                className="
                  p-5 sm:p-6
                  transition-colors
                  hover:bg-slate-50/70
                  dark:hover:bg-slate-800/30
                "
              >
                <div
                  className="
                    flex
                    flex-col
                    gap-4
                  "
                >
                  {/* Product Main Info */}
                  <div
                    className="
                      flex
                      flex-col
                      sm:flex-row
                      sm:items-center
                      gap-4
                    "
                  >
                    {/* Image */}
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="
                          w-14
                          h-14
                          rounded-2xl
                          object-cover
                          border
                          border-slate-200
                          dark:border-slate-700
                          bg-slate-50
                          dark:bg-slate-800
                          shrink-0
                        "
                      />
                    ) : (
                      <div
                        className="
                          w-14
                          h-14
                          rounded-2xl
                          bg-slate-100
                          dark:bg-slate-800
                          flex
                          items-center
                          justify-center
                          shrink-0
                        "
                      >
                        <Package
                          size={23}
                          className="
                            text-slate-400
                            dark:text-slate-500
                          "
                        />
                      </div>
                    )}

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className="
                          font-semibold
                          text-slate-900
                          dark:text-white
                          truncate
                        "
                      >
                        {product.name}
                      </h3>

                      <p
                        className="
                          mt-1
                          text-xs
                          text-slate-500
                          dark:text-slate-400
                        "
                      >
                        {product.category || "-"}
                      </p>
                    </div>

                    {/* Details */}
                    <div
                      className="
                        flex
                        flex-wrap
                        items-center
                        gap-x-6
                        gap-y-3
                        sm:justify-end
                      "
                    >
                      {/* Price */}
                      <div className="min-w-[70px]">
                        <p
                          className="
                            text-xs
                            text-slate-400
                            dark:text-slate-500
                          "
                        >
                          {isArabic ? "السعر" : "Price"}
                        </p>

                        <p
                          className="
                            mt-1
                            font-semibold
                            text-slate-800
                            dark:text-slate-200
                          "
                        >
                          $
                          {Number(
                            String(product.price || "0").replace(
                              "$",
                              ""
                            )
                          )}
                        </p>
                      </div>

                      {/* Stock */}
                      <div className="min-w-[60px]">
                        <p
                          className="
                            text-xs
                            text-slate-400
                            dark:text-slate-500
                          "
                        >
                          {isArabic ? "المخزون" : "Stock"}
                        </p>

                        <p
                          className="
                            mt-1
                            font-semibold
                            text-slate-800
                            dark:text-slate-200
                          "
                        >
                          {stock}
                        </p>
                      </div>

                      {/* Status */}
                      <span
                        className={`
                          inline-flex
                          items-center
                          justify-center
                          px-2.5
                          py-1.5
                          rounded-full
                          text-xs
                          font-medium
                          border

                          ${
                            !isOutOfStock
                              ? `
                                bg-emerald-500/10
                                text-emerald-600
                                dark:text-emerald-400
                                border-emerald-500/10
                              `
                              : `
                                bg-red-500/10
                                text-red-600
                                dark:text-red-400
                                border-red-500/10
                              `
                          }
                        `}
                      >
                        {!isOutOfStock
                          ? isArabic
                            ? "متوفر"
                            : "In Stock"
                          : isArabic
                            ? "غير متوفر"
                            : "Out of Stock"}
                      </span>
                    </div>
                  </div>

                  {/* Record Sale */}
                  <div
                    className={`
                      flex
                      ${
                        isArabic
                          ? "justify-start"
                          : "justify-end"
                      }
                    `}
                  >
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => onRecordSale(product)}
                      className={`
                        inline-flex
                        items-center
                        justify-center
                        gap-2
                        min-h-10
                        px-4
                        rounded-xl
                        text-sm
                        font-semibold
                        transition-all
                        duration-200
                        border

                        ${
                          isOutOfStock
                            ? `
                              cursor-not-allowed
                              opacity-40
                              bg-slate-100
                              dark:bg-slate-800
                              border-slate-200
                              dark:border-slate-700
                              text-slate-400
                              dark:text-slate-500
                            `
                            : `
                              border-transparent
                              hover:-translate-y-0.5
                              hover:shadow-sm
                              active:translate-y-0
                            `
                        }
                      `}
                      style={
                        !isOutOfStock
                          ? {
                              backgroundColor:
                                "color-mix(in srgb, var(--primary-color) 9%, transparent)",
                              color: "var(--primary-color)",
                            }
                          : undefined
                      }
                    >
                      <ShoppingBag size={16} />

                      {isArabic
                        ? "تسجيل بيع"
                        : "Record Sale"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

