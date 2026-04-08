import { Outlet, useLocation } from "react-router-dom";
import { jmllNavBar as JmllNavBar } from "@/jmllComponents/jmllNavBar";

export const jmllMainLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <JmllNavBar />
      <main className="flex-grow">
        {/* La key fuerza a React a recargar el filtro al navegar */}
        <Outlet key={location.pathname} />
      </main>
      <footer className="bg-[#020817] text-slate-500 py-6 text-center text-xs">
        © 2026 JMLL Autocaravanas - Examen React
      </footer>
    </div>
  );
};