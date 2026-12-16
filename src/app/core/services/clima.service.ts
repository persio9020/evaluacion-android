import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, type Observable } from 'rxjs';

import type { Clima } from '../../models/clima.model';

interface RespuestaClimaApi {
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
  };
}

@Injectable({
  providedIn: 'root',
})
export class ClimaService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://api.open-meteo.com/v1/forecast';

  private readonly descripcionesClima: Record<number, string> = {
    0: 'Cielo despejado',
    1: 'Principalmente despejado',
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Niebla',
    48: 'Niebla con escarcha',
    51: 'Llovizna ligera',
    53: 'Llovizna moderada',
    55: 'Llovizna intensa',
    56: 'Llovizna helada ligera',
    57: 'Llovizna helada intensa',
    61: 'Lluvia ligera',
    63: 'Lluvia moderada',
    65: 'Lluvia intensa',
    66: 'Lluvia helada ligera',
    67: 'Lluvia helada intensa',
    71: 'Nevada ligera',
    73: 'Nevada moderada',
    75: 'Nevada intensa',
    77: 'Granizo pequeño de nieve',
    80: 'Chubascos ligeros',
    81: 'Chubascos moderados',
    82: 'Chubascos intensos',
    85: 'Nevadas ligeras',
    86: 'Nevadas intensas',
    95: 'Tormenta eléctrica',
    96: 'Tormenta eléctrica con granizo ligero',
    97: 'Tormenta eléctrica intensa',
    99: 'Tormenta eléctrica con granizo intenso',
  };

  /**
   * Consulta las condiciones meteorológicas de una ubicación.
   */
  obtenerClima(latitud: number, longitud: number): Observable<Clima> {
    const parametros = new HttpParams()
      .set('latitude', latitud)
      .set('longitude', longitud)
      .set('current', 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m')
      .set('timezone', 'auto');

    return this.http.get<RespuestaClimaApi>(this.apiUrl, { params: parametros }).pipe(
      map((respuesta): Clima => ({
        temperatura: respuesta.current.temperature_2m,
        humedad: respuesta.current.relative_humidity_2m,
        velocidadViento: respuesta.current.wind_speed_10m,
        codigoClima: respuesta.current.weather_code,
        descripcionClima: this.obtenerDescripcionClima(respuesta.current.weather_code),
        fechaHora: respuesta.current.time,
      })),
    );
  }

  /**
   * Traduce el código meteorológico a una descripción en español.
   */
  private obtenerDescripcionClima(codigo: number): string {
    return this.descripcionesClima[codigo] ?? 'Condición meteorológica desconocida';
  }
}
