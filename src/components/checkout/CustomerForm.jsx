import { useState, useRef, useEffect } from "react";
import { User, Mail, Building2, MapPin, Globe, ChevronDown, Check } from "lucide-react";
import useCheckout from "../../hooks/useCheckout";
import useTheme from "../../hooks/useTheme";
import countries from "../../data/countries";

export default function CustomerForm() {
  const { t, lang } = useTheme();
  const { customer, setCustomer, errors } = useCheckout();

  const [openDropdown, setOpenDropdown] = useState(null); // 'country' | 'city' | null
  const dropdownRef = useRef(null);

  const isRTL = lang === "ar";

  // إغلاق المنيو عند الضغط في أي مكان خارج المكون
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (name, value) => {
    setCustomer((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "country" ? { city: "" } : {}),
    }));
    setOpenDropdown(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const countryList = Object.keys(countries || {});
  const selectedCountry = countries?.[customer.country];

  const cityList = selectedCountry?.cities
    ? Object.keys(selectedCountry.cities)
    : Array.isArray(selectedCountry)
      ? selectedCountry
      : [];

  const fields = [
    {
      icon: User,
      name: "fullName",
      label: t.landing.checkout.fullName,
      placeholder: t.landing.checkout.fullNamePlaceholder,
      type: "text",
      autoComplete: "name",
    },
    {
      icon: Mail,
      name: "email",
      label: t.landing.checkout.email,
      placeholder: t.landing.checkout.emailPlaceholder,
      type: "email",
      autoComplete: "email",
      disabled: true,
    },
    {
      icon: Building2,
      name: "company",
      label: t.landing.checkout.company,
      placeholder: t.landing.checkout.companyPlaceholder,
      type: "text",
      autoComplete: "organization",
    },
    {
      icon: Globe,
      name: "country",
      label: t.landing.checkout.country,
      placeholder: t.landing.checkout.countryPlaceholder || "اختر الدولة",
      type: "select",
    },
    {
      icon: MapPin,
      name: "city",
      label: t.landing.checkout.city,
      placeholder: t.landing.checkout.cityPlaceholder || "اختر المدينة",
      type: "select",
    },
    {
      icon: MapPin,
      name: "zip",
      label: t.landing.checkout.zip,
      placeholder: t.landing.checkout.zipPlaceholder,
      type: "text",
      autoComplete: "postal-code",
    },
  ];

  const getInputStyle = (isError, isDisabled) => `
    w-full
    min-w-0
    rounded-xl
    border
    py-3.5
    text-sm
    font-medium
    transition-all
    duration-200
    outline-none
    flex
    items-center
    ${isRTL ? "pr-11 pl-4" : "pl-11 pr-4"}
    ${
      isError
        ? "border-red-500 bg-red-50/10 text-red-900 dark:text-red-200"
        : "border-slate-200 dark:border-slate-800"
    }
    ${
      isDisabled
        ? "bg-slate-100/70 text-slate-400 cursor-not-allowed dark:bg-slate-800/40 dark:text-slate-500"
        : "bg-slate-50/50 text-slate-900 focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:bg-slate-900/60 dark:text-white dark:focus:bg-slate-900"
    }
  `;

  return (
    <div className="w-full min-w-0 space-y-6" ref={dropdownRef}>
      <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.landing.checkout.customerInformation ||
            t.landing.checkout.billingInformation}
        </h2>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map((field) => {
          const Icon = field.icon;
          const isError = Boolean(errors?.[field.name]);
          const isSelect = field.type === "select";

          return (
            <div key={field.name} className="relative min-w-0 space-y-1.5">
              <label
                htmlFor={`checkout-${field.name}`}
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
              >
                {field.label}
              </label>

              <div className="relative flex w-full min-w-0 items-center">
                {/* Icon */}
                <Icon
                  size={18}
                  className={`pointer-events-none absolute z-10 text-slate-400 dark:text-slate-500 ${
                    isRTL ? "right-3.5" : "left-3.5"
                  }`}
                />

                {/* Custom Select Box */}
                {isSelect ? (
                  <div className="w-full relative">
                    <button
                      type="button"
                      id={`checkout-${field.name}`}
                      disabled={field.name === "city" && !customer.country}
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === field.name ? null : field.name
                        )
                      }
                      className={`${getInputStyle(
                        isError,
                        field.name === "city" && !customer.country
                      )} justify-between text-start cursor-pointer`}
                    >
                      <span className="truncate">
                        {customer[field.name] || (
                          <span className="text-slate-400 dark:text-slate-500">
                            {field.placeholder}
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 text-slate-400 shrink-0 ${
                          openDropdown === field.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Options List Menu */}
                    {openDropdown === field.name && (
                      <div className="absolute z-50 mt-2 w-full max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                        {field.name === "country" ? (
                          countryList.length > 0 ? (
                            countryList.map((country) => (
                              <button
                                key={country}
                                type="button"
                                onClick={() => handleChange("country", country)}
                                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                  customer.country === country
                                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
                                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60"
                                }`}
                              >
                                <span className="truncate">{country}</span>
                                {customer.country === country && (
                                  <Check size={16} className="shrink-0" />
                                )}
                              </button>
                            ))
                          ) : (
                            <div className="p-3 text-center text-xs text-slate-400">
                              لا توجد دول متاحة
                            </div>
                          )
                        ) : cityList.length > 0 ? (
                          cityList.map((city) => (
                            <button
                              key={city}
                              type="button"
                              onClick={() => handleChange("city", city)}
                              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                customer.city === city
                                  ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
                                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60"
                              }`}
                            >
                              <span className="truncate">{city}</span>
                              {customer.city === city && (
                                <Check size={16} className="shrink-0" />
                              )}
                            </button>
                          ))
                        ) : (
                          <div className="p-3 text-center text-xs text-slate-400">
                            لا توجد مدن متاحة
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Standard Input Field */
                  <input
                    id={`checkout-${field.name}`}
                    type={field.type}
                    name={field.name}
                    value={customer[field.name] || ""}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    disabled={field.disabled}
                    aria-invalid={isError}
                    className={getInputStyle(isError, field.disabled)}
                  />
                )}
              </div>

              {isError && (
                <p className="mt-1 text-xs font-medium text-red-500">
                  {errors[field.name]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}