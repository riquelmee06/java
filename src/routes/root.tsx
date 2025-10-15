import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function Root() {
  return (
    <div className="bg-sky-100 text-slate-900 min-h-screen">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}