import { useEffect, useState } from "react";
import { hotelService } from "../services/hotelService";

export function useHotels() {
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    hotelService
      .getHotels()
      .then(setHotels)
      .finally(() => setLoading(false));
  }, []);

  return { hotels, loading };
}
