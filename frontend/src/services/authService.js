import { api } from "./api.js";

export const signup = async (account) => {
  const response = await api.post("/api/accounts/signup", account);
  return response.data;
};

export const login = async (credentials) => {
  const response = await api.post("/api/accounts/login", credentials);
  return response.data;
};

export const updateAccount = async (accountId, account) => {
  const response = await api.put(`/api/accounts/${accountId}`, account);
  return response.data;
};
