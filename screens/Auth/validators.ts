export const validateEmail = (value: string) => {
  if (!value) return 'Email is required';
  const emailRegex = /[^@\s]+@[^@\s]+\.[^@\s]+/;
  return emailRegex.test(value) ? '' : 'Enter a valid email address';
};

export const validatePassword = (value: string) => {
  if (!value) return 'Password is required';
  if (value.length < 8) return 'Password must be at least 8 characters';
  return '';
};

export const validatePhone = (value: string) => {
  if (!value) return 'Phone number is required';
  const phoneRegex = /^\+?[0-9]{10,15}$/;
  return phoneRegex.test(value) ? '' : 'Enter a valid phone number with country code';
};

export const validateOtp = (value: string) => {
  if (!value) return 'Verification code is required';
  return value.length >= 4 ? '' : 'Code looks too short';
};
