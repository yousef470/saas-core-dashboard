const coupons = {
  SAVE10: 10,
  SAVE20: 20,
  WELCOME50: 50,
};

export function validateCoupon(code) {
  const normalizedCode = code
    ?.trim()
    .toUpperCase();

  const discount = coupons[normalizedCode];

  if (!discount) {
    return {
      valid: false,
      discount: 0,
    };
  }

  return {
    valid: true,
    discount,
  };
}