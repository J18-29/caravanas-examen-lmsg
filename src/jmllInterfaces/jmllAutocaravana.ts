export interface jmllMedidas {
  longitud: number;
  anchura: number;
  altura: number;
}

export interface jmllAutocaravana {
  cod: string;
  marca: string;
  modelo: string;
  tipo: string;
  descripcion: string; 
  precio_eur: number;
  imagenes: string[];
}