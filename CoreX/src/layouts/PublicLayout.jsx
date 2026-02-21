import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

export default function PublicLayout() {
  return (
    <div className="bg-background min-h-screen text-white font-sans selection:bg-teal-500 selection:text-black">
      <Navbar />
      <Outlet />
    </div>
  );
}
