import { DecimalPipe } from '@angular/common';
import type { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonSpinner } from '@ionic/angular';

import { ClimaService } from '../core/services/clima.service';
import type { Clima } from '../models/clima.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonSpinner, DecimalPipe],
})
export class HomePage {
  private readonly climaService = inject(ClimaService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  clima: Clima | null = null;
  cargando = false;
  mensajeError: string | null = null;

  private readonly latitud = 4.711;
  private readonly longitud = -74.0721;

  /**
   * Devuelve un icono representativo de la condición meteorológica.
   */
  obtenerIconoClima(codigo: number): string {
    if (codigo === 0) {
      return '☀️';
    }

    if ([1, 2].includes(codigo)) {
      return '🌤️';
    }

    if (codigo === 3) {
      return '☁️';
    }

    if ([45, 48].includes(codigo)) {
      return '🌫️';
    }

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(codigo)) {
      return '🌧️';
    }

    if ([71, 73, 75, 77, 85, 86].includes(codigo)) {
      return '❄️';
    }

    if ([95, 96, 97, 99].includes(codigo)) {
      return '⛈️';
    }

    return '🌡️';
  }

  /**
   * Consulta las condiciones meteorológicas de Bogotá.
   */
  leerClima(): void {
    this.cargando = true;
    this.mensajeError = null;
    this.clima = null;

    this.climaService.obtenerClima(this.latitud, this.longitud).subscribe({
      next: (respuesta: Clima) => {
        console.log('Respuesta meteorológica recibida:', respuesta);

        this.clima = respuesta;
        this.cargando = false;

        this.changeDetector.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.mensajeError =
          'No fue posible consultar el estado del tiempo. Verifica tu conexión e inténtalo nuevamente.';

        this.cargando = false;

        console.error('Error al consultar el clima:', error);

        this.changeDetector.detectChanges();
      },
    });
  }
}
