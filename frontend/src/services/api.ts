import api from "../api/client";

export const getHotels = () => api.get("/hotels");

export const getDevices = () => api.get("/devices");

export const createHotel = (data: any) => api.post("/hotels", data);
