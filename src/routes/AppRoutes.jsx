<Route path="/login" element={<Login />} />
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Tenant from "../pages/Tenant/Tenant";
import Landlord from "../pages/Landlord/Landlord";
import Admin from "../pages/Admin/Admin";
import ProtectedRoute from "../components/Auth/ProtectedRoute";
import PropertyDetails from "../pages/PropertyDetails/PropertyDetails";

function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/tenant" element={<Tenant />} />

        <Route path="/landlord" element={<Landlord />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route path="/property/:id" element={<PropertyDetails />} />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;