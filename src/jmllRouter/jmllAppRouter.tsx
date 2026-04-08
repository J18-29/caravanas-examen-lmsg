import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { jmllMainLayout as JmllMainLayout } from "@/jmllLayouts/jmllMainLayout";
import { jmllHomePage as JmllHomePage } from "@/jmllPages/jmllHomePage";
import { JmllAutoCaravanasPage } from "@/jmllPages/jmllAutoCaravanasPage";
import { JmllAutoCaravanaCardDetalle } from "@/jmlldetalles/jmllAutoCaravanaDetalle";




export const jmllAppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<JmllMainLayout />}>
          <Route index element={<JmllHomePage />} />
          {/* Categorías dinámicas */}
          <Route path="integrales" element={<JmllAutoCaravanasPage />} />
          <Route path="perfiladas" element={<JmllAutoCaravanasPage />} />
          <Route path="campers" element={<JmllAutoCaravanasPage />} />
          <Route path="capuchinas" element={<JmllAutoCaravanasPage />} />
          <Route path="contacto" element={<div>Página de Contacto</div>} />
          {/* Detalle corregido */}
          <Route path="detalle/:id" element={<JmllAutoCaravanaCardDetalle />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};