import { jmllAutoCaravanaCard as JmllAutoCaravanaCard } from "./jmllAutoCaravanaCard";

interface Props {
  jmllLista: any[]
}
export const JmllAutoCaravanasCard = ({ jmllLista }: Props) => {
  return (
    // Grid de 3 columnas para PC
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {jmllLista.map((item) => (
        <JmllAutoCaravanaCard key={item.cod} jmllData={item} />
      ))}
    </div>
  );
};