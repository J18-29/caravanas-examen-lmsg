import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/jmllComponents/ui/card";
import { Button } from "@/jmllComponents/ui/button";
import { useNavigate } from "react-router-dom";

export const jmllAutoCaravanaCard = ({ jmllData }: { jmllData: any }) => {
  const navigate = useNavigate();

  return (
    <Card className="overflow-hidden shadow-lg border-none bg-white">
      <img src={jmllData.imagenes[0]} className="w-full h-48 object-cover" />
      <CardHeader className="p-4 flex flex-row justify-between items-center">
        <CardTitle className="text-lg font-bold">{jmllData.modelo}</CardTitle>
        <span className="bg-blue-900 text-white text-[10px] px-2 py-1 rounded uppercase font-bold">
          {jmllData.marca}
        </span>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <div className="bg-yellow-100 text-center py-2 font-black text-xl rounded-lg mb-2">
          {jmllData.precio_eur} €
        </div>
      </CardContent>
      <CardFooter className="p-0">
        <Button 
          onClick={() => navigate(`/detalle/${jmllData.cod}`)}
          className="w-full rounded-none bg-black hover:bg-slate-800 text-white h-12 uppercase font-bold"
        >
          Ver Detalles
        </Button>
      </CardFooter>
    </Card>
  );
};