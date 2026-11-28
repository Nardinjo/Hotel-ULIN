import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import HotelTVs from "./pages/HotelTVs";
import Devices from "./pages/Devices";
import Rooms from "./pages/Rooms";
import Settings from "./pages/Settings";
import TVDetails from "./pages/TVDetails";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Hotels />} />
      <Route path="/hotels" element={<Hotels />} />
      <Route path="/hotel/:id" element={<HotelDetails />} />
      <Route path="/hotel/:id/tvs" element={<HotelTVs />} />

      <Route path="/devices" element={<Devices />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/tv/:deviceId" element={<TVDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
