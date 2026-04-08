export const jmllHomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight lg:text-6xl mb-4">
        Bienvenido a <span className="text-blue-600">jmllAutoCaravanas</span>
      </h1>
      <p className="text-xl text-muted-foreground max-w-[700px]">
        Selecciona un tipo de autocaravana en el menú superior para ver nuestro catálogo disponible.
      </p>
    </div>
  );
};