export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validateSignup = ({ username, email, password, confirmPassword }) => {
  if (!username || !email || !password || !confirmPassword)
    return "All fields are required";

  if (!validateEmail(email)) return "Invalid email format";

  if (password !== confirmPassword) return "Passwords do not match";

  return null;
};
