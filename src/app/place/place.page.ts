import { DatePipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
} from '@ionic/angular';
import { Place, PlacesService } from '../places';

@Component({
  selector: 'app-place',
  templateUrl: 'place.page.html',
  styles: [`img { width: 100%; border-radius: 12px; }`],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, DatePipe],
})
export class PlacePage {
  private svc = inject(PlacesService);
  id = input.required<string>(); // filled from :id thanks to withComponentInputBinding() in main.ts
  place = signal<Place | undefined>(undefined);

  async ionViewWillEnter() {
    this.place.set(await this.svc.get(this.id()));
  }
}
