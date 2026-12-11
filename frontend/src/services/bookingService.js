import { api } from "./api.js";

const BASE_URL = "/api/bookings";

export const getBookings = async (date) => {
  const response = await api.get(BASE_URL, { params: { date } });
  return response.data;
};

export const createBooking = async (booking) => {
  const response = await api.post(BASE_URL, booking);
  return response.data;
};