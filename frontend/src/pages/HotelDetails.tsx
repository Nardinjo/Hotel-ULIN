import { Link, useParams } from "react-router-dom";

export default function HotelDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: 30 }}>

      <h1>Hotel #{id}</h1>

      <hr />

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,220px)",
        gap: 20
      }}>

        <Link to={`/hotel/${id}/tvs`}>
          <button style={{width:"220px",height:"90px"}}>
            📺 TVs
          </button>
        </Link>

        <Link to={`/hotel/${id}/rooms`}>
          <button style={{width:"220px",height:"90px"}}>
            🛏 Rooms
          </button>
        </Link>

        <Link to={`/hotel/${id}/wifi`}>
          <button style={{width:"220px",height:"90px"}}>
            📶 WiFi
          </button>
        </Link>

        <Link to={`/hotel/${id}/iptv`}>
          <button style={{width:"220px",height:"90px"}}>
            📡 IPTV
          </button>
        </Link>

        <Link to={`/hotel/${id}/branding`}>
          <button style={{width:"220px",height:"90px"}}>
            🎨 Branding
          </button>
        </Link>

        <Link to={`/hotel/${id}/settings`}>
          <button style={{width:"220px",height:"90px"}}>
            ⚙ Settings
          </button>
        </Link>

      </div>

    </div>
  );
}
