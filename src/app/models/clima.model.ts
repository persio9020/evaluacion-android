/**
 * Representa la información meteorológica
 * obtenida del servicio Open-Meteo.
 */
export interface Clima {
  temperatura: number;
  humedad: number;
  velocidadViento: number;
  codigoClima: number;
  descripcionClima: string;
  fechaHora: string;
}
