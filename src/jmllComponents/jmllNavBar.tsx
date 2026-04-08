import { NavLink } from "react-router-dom";

export const jmllNavBar = () => {
  const categorias = ["Integrales", "Perfiladas", "Campers", "Capuchinas"];

  return (
    <nav className="bg-[#020817] p-6 flex justify-center gap-10">
      <NavLink to="/" className={({isActive}) => isActive ? "text-blue-500" : "text-white"}>Home</NavLink>
      {categorias.map(cat => (
        <NavLink 
          key={cat} 
          to={`/${cat.toLowerCase()}`} 
          className={({isActive}) => isActive ? "text-blue-500 font-bold" : "text-slate-300 hover:text-blue-400"}
        >
          {cat}
        </NavLink>
      ))}
    </nav>
  );
};