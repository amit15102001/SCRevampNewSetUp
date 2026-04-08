export const REGEX = {
  // 1. Alphanumeric (letters + numbers)
  ALPHANUMERIC: /^[A-Za-z0-9]+$/,

  // 2. Policy Number (exact 11 characters, alphanumeric or only digits depending on your rule)
  POLICY_NUMBER: /^[A-Za-z0-9]{11}$/,

  // 3. Email Validation (industry standard)
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,

  // 4. MPIN (exact 6 digits)
  MPIN: /^\d{6}$/,

  // 5. Name (letters, space, . allowed)
  NAME: /^[A-Za-z .'-]{2,50}$/,

  // 6. Mobile Number (10 digits India)
  MOBILE: /^[6-9]\d{9}$/,

  // 7. PAN Number (ABCDE1234F format)
  PAN: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,

  // 8. Aadhaar Number (12 digits)
  AADHAAR: /^\d{12}$/,

  // 9. Only Numbers (any length)
  ONLY_DIGITS: /^\d+$/,

  // 10. Only Letters
  ONLY_LETTERS: /^[A-Za-z]+$/,

  // 11. Amount (decimal allowed)
  AMOUNT: /^\d+(\.\d{1,2})?$/,

  // 12. Address (letters, numbers, comma, slash, hyphen, space)
  ADDRESS: /^[A-Za-z0-9\s,./-]{3,200}$/,
  
  // 13. Password (8–20 chars, one uppercase, one number)
  PASSWORD: /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,20}$/,
};
