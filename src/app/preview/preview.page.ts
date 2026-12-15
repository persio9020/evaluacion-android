import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonImg } from '@ionic/angular';

@Component({
  selector: 'app-preview',
  templateUrl: 'preview.page.html',
  styleUrls: ['preview.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonImg],
})
export class PreviewPage {
  private readonly router = inject(Router);

  fotografiaUrl: string | null = window.history.state?.fotografiaUrl ?? null;

  fotografiaUri: string | null = window.history.state?.fotografiaUri ?? null;

  continuar(): void {
    console.log('URI en vista previa:', this.fotografiaUri);

    this.router.navigate(['/form'], {
      state: {
        fotografiaUrl: this.fotografiaUrl,
        fotografiaUri: this.fotografiaUri,
      },
    });
  }

  volverAlMenu(): void {
    this.router.navigate(['/home']);
  }
}
