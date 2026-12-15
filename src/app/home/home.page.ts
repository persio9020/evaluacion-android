import { Component, ChangeDetectionStrategy } from '@angular/core';

import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class HomePage {
  tomarFotografia(): void {
    console.log('Seleccionó Tomar Fotografía');
  }

  listarFotografias(): void {
    console.log('Seleccionó Listado de Fotos');
  }
}
