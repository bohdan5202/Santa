import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonThumbnail, IonLabel, IonFab, IonFabButton, IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { camera } from 'ionicons/icons';
import { Place, PlacesService } from '../places';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonThumbnail,
            IonLabel, IonFab, IonFabButton, IonIcon, RouterLink, DatePipe],
})
export class HomePage {
  private svc = inject(PlacesService);
  places = signal<Place[]>([]);

  constructor() { addIcons({ camera }); }

  async ionViewWillEnter() {
    this.places.set(await this.svc.getAll());
  }
}
