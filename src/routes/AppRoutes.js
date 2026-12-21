import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/home";
import Login from "../pages/login";
import Register from "../pages/register";
import Listvilla from "../pages/villa/villa";
import DetailVilla from "../pages/villa/detail_villa";
import Bantuan from "../pages/bantuan/bantuan";
import TentangKami from "../pages/tentang_kami/tentang_kami";
import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../admin/components/AdminLayout";
import AdminDashboard from "../admin/pages/AdminDashboard";
import UserControl from "../admin/pages/UserControl";
import VillaControl from "../admin/pages/VillaControl";
import AddVilla from "../admin/pages/AddVilla";
import ReservationControl from "../admin/pages/ReservationControl";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/daftar-villa" element={<Listvilla />} />
      <Route path="/daftar-villa/:id" element={<DetailVilla />} />
      <Route path="/bantuan" element={<Bantuan />} />
      <Route path="/tentang-kami" element={<TentangKami />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<UserControl />} />
        <Route path="villas" element={<VillaControl />} />
        <Route path="add-villa" element={<AddVilla />} />
        <Route path="edit-villa/:id" element={<AddVilla />} />
        <Route path="reservations" element={<ReservationControl />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
