import { useEffect, useState } from "react";

export interface TV {
  device_id: string;
  hotel: string;
  room: string;
  ip: string;
  mac: string;
  model: string;
  manufacturer: string;
  launcher_version: string;
  online: number;
  last_seen: string;
}

export default function useTVs() {
  const [tvs, setTVs] = useState<TV[]>([]);

  useEffect(() => {
    const load = () => {
      fetch(window.location.protocol + "//localhost:3000/devices")
        .then((r) => r.json())
        .then(setTVs)
        .catch(console.error);
    };

    load();

    const timer = setInterval(load, 5000);

    return () => clearInterval(timer);
  }, []);

  return tvs;
}
