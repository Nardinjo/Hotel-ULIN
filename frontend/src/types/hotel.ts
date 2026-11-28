export interface Hotel {
  id: number;
  name: string;
  country: string;
  city: string;
  address: string;
  rooms: number;
  tvs: number;
  onlineTVs: number;
  status: "Online" | "Warning" | "Offline";
  lastSeen: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  logo?: string;
}