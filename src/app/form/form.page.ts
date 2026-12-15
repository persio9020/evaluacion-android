import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonInput,
  IonTextarea,
  IonLabel,
} from '@ionic/angular';
import { Capacitor } from '@capacitor/core';

import { DatabaseService } from '../services/database.service';
import { PhotoStorageService } from '../services/photo-storage.service';

@Component({
  selector: 'app-form',
  templateUrl: 'form.page.html',
  styleUrls: ['form.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonInput, IonTextarea, IonLabel],
})
export class FormPage {
  private readonly router = inject(Router);
  private readonly databaseService = inject(DatabaseService);
  private readonly photoStorageService = inject(PhotoStorageService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  fotografiaUrl: string | null = window.history.state?.fotografiaUrl ?? null;

  fotografiaUri: string | null = window.history.state?.fotografiaUri ?? null;

  fotografiaId: number | null = window.history.state?.fotografiaId ?? null;

  rutaFotografia: string | null = window.history.state?.rutaFotografia ?? null;

  modoConsulta: boolean = window.history.state?.modoConsulta ?? false;

  nombre = window.history.state?.nombre ?? '';
  descripcion = window.history.state?.descripcion ?? '';

  async ionViewWillEnter(): Promise<void> {
    if (this.modoConsulta && this.rutaFotografia) {
      await this.cargarImagenExistente();
    }
  }

  private async cargarImagenExistente(): Promise<void> {
    try {
      const uri = await this.photoStorageService.obtenerUriFotografia(this.rutaFotografia!);

      this.fotografiaUrl = Capacitor.convertFileSrc(uri);
    } catch (error) {
      console.error('Error al recuperar la fotografía:', error);
    } finally {
      this.changeDetector.markForCheck();
    }
  }

  async guardar(): Promise<void> {
    if (this.modoConsulta) {
      await this.aceptarConsulta();
      return;
    }

    if (!this.nombre.trim() || !this.descripcion.trim() || !this.fotografiaUri) {
      return;
    }

    try {
      const rutaFotografia = await this.photoStorageService.guardarFotografia(this.fotografiaUri);

      await this.databaseService.guardarFotografia({
        nombre: this.nombre.trim(),
        descripcion: this.descripcion.trim(),
        ruta_fotografia: rutaFotografia,
      });

      console.log('Fotografía guardada correctamente.');

      await this.router.navigate(['/home']);
    } catch (error) {
      console.error('Error al guardar la fotografía:', error);
    }
  }

  async aceptarConsulta(): Promise<void> {
    await this.router.navigate(['/listado']);
  }

  volver(): void {
    if (this.modoConsulta) {
      void this.aceptarConsulta();
      return;
    }

    this.router.navigate(['/home']);
  }
}
