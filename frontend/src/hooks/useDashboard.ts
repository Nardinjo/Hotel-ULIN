import { useEffect, useState } from "react";

export interface DashboardStats {
  hotels: number;
  rooms: number;
  devices: number;
  online: number;
  offline: number;
}

export function useDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    hotels: 0,
    rooms: 0,
    devices: 0,
    online: 0,
    offline: 0,
  });

  useEffect(() => {
    fetch(window.location.protocol + "//localhost:3000/dashboard")
      .then((r) => r.json())
      .then(setStats)
      .catch(console.error);
  }, []);

  return stats;
}
