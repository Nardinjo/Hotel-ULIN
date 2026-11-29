import { Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import HotelTVs from "./pages/HotelTVs";
import Devices from "./pages/Devices";
import Rooms from "./pages/Rooms";
import Settings from "./pages/Settings";
import Branding from "./pages/Branding";
import IPTV from "./pages/IPTV";
import Apps from "./pages/Apps";
import Messages from "./pages/Messages";
import OTAUpdates from "./pages/OTAUpdates";
import Analytics from "./pages/Analytics";
import TVDetails from "./pages/TVDetails";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Routes>
                <Route
                  path="/"
                  element={<Navigate to="/dashboard" replace />}
                />

                <Route
                  path="/dashboard"
                  element={<Dashboard />}
                />

                <Route
                  path="/hotels"
                  element={<Hotels />}
                />

                <Route
                  path="/hotel/:id"
                  element={<HotelDetails />}
                />

                <Route
                  path="/hotel/:id/tvs"
                  element={<HotelTVs />}
                />

                <Route
                  path="/devices"
                  element={<Devices />}
                />

                <Route
                  path="/rooms"
                  element={<Rooms />}
                />

                <Route
                  path="/settings"
                  element={<Settings />}
                />

                <Route path="/branding" element={<Branding />} />
                <Route path="/iptv" element={<IPTV />} />
                <Route path="/apps" element={<Apps />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/ota" element={<OTAUpdates />} />
                <Route path="/analytics" element={<Analytics />} />

                <Route
                  path="/tv/:deviceId"
                  element={<TVDetails />}
                />

                <Route
                  path="*"
                  element={<Navigate to="/dashboard" replace />}
                />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}