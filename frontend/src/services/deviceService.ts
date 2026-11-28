import api from "../api/client";
import { API } from "../api/endpoints";

export const deviceService = {
  async getDevices() {
    const { data } = await api.get(API.DEVICES.LIST);
    return data;
  }
};