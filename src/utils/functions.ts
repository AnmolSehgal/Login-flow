import { COUNTRY_CODES } from "./constants";

// mask email function
export const maskEmail = (email: string) => {
  const [username, domain] = email.split("@");
  //include @ and mask
  return `${username.slice(0, 2)}***@${domain}`;
};

export const validateEmail = (email: string) => {
  if (!email.trim()) {
    return "Email is required";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return "Please enter a valid email address";
  }

  return "";
};

export const validatePhoneNumber = (phoneNumber: string) => {
  return phoneNumber.length === 10;
};
export const validateCountryCode = (countryCode: string) => {
  return COUNTRY_CODES.some((code) => code.value === countryCode);
};
