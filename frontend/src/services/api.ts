import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 5000,
});

export const getHotels = () => api.get("/hotels");
export const getDevices = () => api.get("/devices");
export const createHotel = (data:any) => api.post("/hotels", data);
