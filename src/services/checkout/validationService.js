export function validateCustomer(customer) {
  const errors = {};

  if (!customer.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!customer.email.trim()) {
    errors.email = "Email is required.";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(customer.email)) {
      errors.email = "Invalid email address.";
    }
  }

  if (!customer.country.trim()) {
    errors.country = "Country is required.";
  }

  if (!customer.city.trim()) {
    errors.city = "City is required.";
  }

  if (!customer.zip.trim()) {
    errors.zip = "ZIP Code is required.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateBilling(method, billing) {
  const errors = {};

  if (
    method === "visa" ||
    method === "mastercard"
  ) {
    if (!billing.cardHolder.trim())
      errors.cardHolder = "Card holder is required.";

    if (
      billing.cardNumber.replace(/\s/g, "").length < 16
    )
      errors.cardNumber = "Invalid card number.";
if (!billing.expiry.trim()) {
  errors.expiry = "Expiry date is required.";
}

if (!billing.cvv.trim()) {
  errors.cvv = "CVV is required.";
} else if (billing.cvv.length < 3) {
  errors.cvv = "Invalid CVV.";
}
  }

  if (method === "paypal") {
if (!billing.paypalEmail.trim()) {
  errors.paypalEmail = "Paypal email is required.";
} else {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(billing.paypalEmail)) {
    errors.paypalEmail = "Invalid Paypal email.";
  }
}
  }

  if (method === "crypto") {
if (!billing.walletAddress.trim()) {
  errors.walletAddress = "Wallet address is required.";
}

if (!billing.cryptoCurrency.trim()) {
  errors.cryptoCurrency = "Select a currency.";
}
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}