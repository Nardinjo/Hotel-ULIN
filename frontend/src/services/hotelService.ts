import api from "../api/client";
import { API } from "../api/endpoints";

export const hotelService = {
  async getHotels() {
    const { data } = await api.get(API.HOTELS.LIST);
    return data;
  },

  async createHotel(payload: any) {
    const { data } = await api.post(API.HOTELS.CREATE, payload);
    return data;
  },

  async updateHotel(id: number, payload: any) {
    const { data } = await api.put(API.HOTELS.UPDATE(id), payload);
    return data;
  },

  async deleteHotel(id: number) {
    const { data } = await api.delete(API.HOTELS.DELETE(id));
    return data;
  }
};