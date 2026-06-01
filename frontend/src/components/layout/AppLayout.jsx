import { Outlet } from "react-router-dom";
import AiChat from "../widgets/AiChat.jsx";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";

export default function AppLayout() {
  return (
    <div className="min-h-screen overflow-hidden bg-ink text-slate-100">
      <Navbar />
      <main className="pt-20">
        <Outlet />
      </main>
      <Footer />
      <AiChat />
    </div>
  );
}
