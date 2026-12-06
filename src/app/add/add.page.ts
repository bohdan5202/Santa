import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonButton, IonIcon, IonInput, IonTextarea, NavController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { camera } from 'ionicons/icons';
import { PlacesService } from '../places';

@Component({
  selector: 'app-add',
  templateUrl: 'add.page.html',
  styles: [`.preview { width: 100%; border-radius: 12px; margin-bottom: 12px; }
            ion-input, ion-textarea { margin-top: 12px; }`],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
            IonButton, IonIcon, IonInput, IonTextarea, FormsModule, DatePipe],
})
export class AddPage {
  private svc = inject(PlacesService);
  private nav = inject(NavController);

  photo = signal<string | null>(null);
  title = signal('');
  description = signal('');
  date = signal<string | null>(null);
  coords = signal<{ lat: number | null; lng: number | null }>({ lat: null, lng: null });
  saving = signal(false);

  constructor() { addIcons({ camera }); }

  async takePhoto() {
    try {
      this.photo.set(await this.svc.takePhoto());
      this.date.set(new Date().toISOString());
      this.coords.set(await this.svc.getLocation());
    } catch {
      return;
    }
  }

  async save() {
    this.saving.set(true);
    await this.svc.add({
      base64: this.photo()!,
      title: this.title(),
      description: this.description(),
      date: this.date()!,
      ...this.coords(),
    });
    this.nav.navigateBack('/home');
  }
}
