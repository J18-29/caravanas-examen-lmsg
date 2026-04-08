import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/jmllComponents/ui/card";
import { Button } from "@/jmllComponents/ui/button";
// Rutas corregidas según tu estructura de archivos
import autosjson from "@/jmllModel/jmllData/jmllAutocaravanas.json"; 


export const JmllAutoCaravanaCardDetalle = () => {
  
  const { id } = useParams(); 
  const navigate = useNavigate();


  const auto = (autosjson as any[]).find((a) => String(a.cod) === String(id));

  if (!auto) {
    return (
      <div className="p-20 text-center">
        <h2 className="text-xl font-bold text-slate-400">Autocaravana no encontrada</h2>
        <Button onClick={() => navigate("/")} className="mt-4">Volver al Inicio</Button>
      </div>
    );
  }

  return (
    <Card className="overflow-hidden border-none shadow-2xl bg-white max-w-2xl mx-auto my-10">
      <img  
        src={auto.imagenes[0]} 
        alt={auto.modelo} 
        className="w-full h-80 object-cover" 
      />
      
      <CardHeader className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-1">{auto.tipo}</p>
            <CardTitle className="text-3xl font-black text-slate-900">{auto.modelo}</CardTitle>
          </div>
          <span className="bg-slate-900 text-white text-xs px-3 py-1 rounded-full font-bold uppercase">
            {auto.marca}
          </span>
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-6">
        <div className="bg-yellow-100 border-2 border-yellow-400 text-center py-4 font-black text-3xl rounded-xl mb-6 text-slate-800">
          {Number(auto.precio_eur).toLocaleString()} €
        </div>
        
        <div className="space-y-4">
            <h3 className="font-bold text-slate-800 border-b pb-2">Descripción del Vehículo</h3>
            <p className="text-slate-600 leading-relaxed">
              {auto.descripcion}
            </p>
        </div>
      </CardContent>

      <CardFooter className="p-0">
        <Button 
          onClick={() => navigate(-1)} 
          className="w-full rounded-none bg-blue-600 hover:bg-blue-700 text-white h-16 uppercase font-black text-sm tracking-widest"
        >
          ← Volver al Listado de {auto.tipo}
        </Button>
      </CardFooter>
    </Card>
  );
};