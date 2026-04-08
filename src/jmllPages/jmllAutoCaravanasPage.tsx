import { useLocation } from "react-router-dom";
import jmllDatos from "@/jmllModel/jmllData/jmllAutocaravanas.json";

import { JmllAutoCaravanasCard } from "@/jmllComponents/main/jmllAutoCaravanasCard";

export const JmllAutoCaravanasPage = () => {
  const location = useLocation();
  const jmllTipoUrl = location.pathname.substring(1); 

  const jmllListaFiltrada = (jmllDatos as any[]).filter(
    (auto) => auto.tipo.toLowerCase() === jmllTipoUrl.toLowerCase()
  );

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-4xl font-black text-slate-800 uppercase mb-8 border-b pb-4">
        Gama <span className="text-blue-600">{jmllTipoUrl}</span>
      </h1>
      <JmllAutoCaravanasCard jmllLista = {jmllListaFiltrada} />
    </div>
  );
};