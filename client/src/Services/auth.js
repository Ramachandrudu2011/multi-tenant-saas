import api from "./api";

// Login
export const login = async (data) => {
  return await api.post("/auth/login", data);
};

// Register
export const register = async (data) => {
  return await api.post("/auth/register", data);
};

// Forgot Password
export const forgotPassword = async (data) => {
  return await api.post("/auth/forgot-password", data);
};

// Verify OTP
export const verifyOtp = async (data) => {
  return await api.post("/auth/verify-otp", data);
};