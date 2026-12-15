import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Camera } from '@capacitor/camera';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class HomePage {
  private readonly router = inject(Router);

  async tomarFotografia(): Promise<void> {
    try {
      const fotografia = await Camera.takePhoto({
        quality: 90,
        includeMetadata: true,
      });

      await this.router.navigate(['/preview'], {
        state: {
          fotografiaUrl: fotografia.webPath,
          fotografiaUri: fotografia.uri,
        },
      });
    } catch (error) {
      console.error('Error al capturar fotografía:', error);
    }
  }

  listarFotografias(): void {
    this.router.navigate(['/listado']);
  }
}
