import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createHotel, getHotels } from "../services/api";

export default function Hotels() {
  const [hotels, setHotels] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");

  const navigate = useNavigate();

  async function load() {
    const res = await getHotels();
    setHotels(res.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function addHotel() {
    if (!name.trim()) return;

    await createHotel({
      name,
      city
    });

    setName("");
    setCity("");

    load();
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>Hotels</h1>

      <input
        placeholder="Hotel Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="City"
        value={city}
        onChange={(e)=>setCity(e.target.value)}
      />

      <button onClick={addHotel}>
        Add Hotel
      </button>

      <hr/>

      {hotels.map((h:any)=>(
        <div
          key={h.id}
          onClick={()=>navigate(`/hotel/${h.id}`)}
          style={{
            border:"1px solid #ccc",
            padding:15,
            marginBottom:10,
            cursor:"pointer"
          }}
        >
          <b>{h.name}</b><br/>
          {h.city}
        </div>
      ))}
    </div>
  );
}
