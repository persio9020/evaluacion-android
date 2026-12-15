import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonText,
} from '@ionic/angular';

import { DatabaseService } from '../services/database.service';
import type { Fotografia } from '../services/database.service';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.page.html',
  styleUrls: ['./listado.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonList, IonItem, IonLabel, IonText],
})
export class ListadoPage {
  private readonly router = inject(Router);
  private readonly databaseService = inject(DatabaseService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  fotografias: Fotografia[] = [];
  cargando = false;
  error: string | null = null;

  async ionViewWillEnter(): Promise<void> {
    await this.cargarFotografias();
  }

  async cargarFotografias(): Promise<void> {
    this.cargando = true;
    this.error = null;
    this.changeDetector.markForCheck();

    try {
      this.fotografias = await this.databaseService.listarFotografias();

      console.log('FOTOGRAFÍAS DEL LISTADO:', JSON.stringify(this.fotografias, null, 2));
    } catch (error) {
      console.error('Error al consultar fotografías:', error);
      this.error = 'No fue posible cargar las fotografías.';
    } finally {
      this.cargando = false;
      this.changeDetector.markForCheck();
    }
  }

  seleccionarFotografia(fotografia: Fotografia): void {
    this.router.navigate(['/form'], {
      state: {
        fotografiaId: fotografia.id,
        fotografiaUrl: null,
        fotografiaUri: null,
        nombre: fotografia.nombre,
        descripcion: fotografia.descripcion,
        rutaFotografia: fotografia.ruta_fotografia,
        modoConsulta: true,
      },
    });
  }

  volverAlMenu(): void {
    this.router.navigate(['/home']);
  }
}
