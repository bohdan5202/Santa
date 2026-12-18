import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Geolocation } from '@capacitor/geolocation';
import { Preferences } from '@capacitor/preferences';

export interface Place {
  id: string;
  title: string;
  description: string;
  photo: string;
  photoUrl?: string;
  date: string;
  lat: number | null;
  lng: number | null;
}

const KEY = 'places';

@Injectable({ providedIn: 'root' })
export class PlacesService {
  async getAll(): Promise<Place[]> {
    const { value } = await Preferences.get({ key: KEY });
    const places: Place[] = value ? JSON.parse(value) : [];
    for (const p of places) p.photoUrl = await this.photoUrl(p.photo);
    return places;
  }

  async get(id: string): Promise<Place | undefined> {
    return (await this.getAll()).find((p) => p.id === id);
  }

  async takePhoto(): Promise<string> {
    const photo = await Camera.getPhoto({
      source: CameraSource.Camera,
      resultType: CameraResultType.Base64,
      quality: 60,
      // PWA: open the phone's own camera app instead of a camera drawn inside the web page
      webUseInput: true,
    });
    return photo.base64String!;
  }

  async getLocation(): Promise<{ lat: number | null; lng: number | null }> {
    try {
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 10000 });
      return { lat: pos.coords.latitude, lng: pos.coords.longitude };
    } catch {
      return { lat: null, lng: null };
    }
  }

  async add(data: Omit<Place, 'id' | 'photo' | 'photoUrl'> & { base64: string }) {
    const id = Date.now().toString();
    const photo = `${id}.jpeg`;
    await Filesystem.writeFile({ path: photo, data: data.base64, directory: Directory.Data });

    const places = await this.getAll();
    places.unshift({ id, photo, title: data.title, description: data.description, date: data.date, lat: data.lat, lng: data.lng });
    const toStore = places.map(({ photoUrl, ...rest }) => rest);
    await Preferences.set({ key: KEY, value: JSON.stringify(toStore) });
  }

  private async photoUrl(file: string): Promise<string> {
    if (!Capacitor.isNativePlatform()) {
      const f = await Filesystem.readFile({ path: file, directory: Directory.Data });
      return 'data:image/jpeg;base64,' + f.data;
    }
    const { uri } = await Filesystem.getUri({ path: file, directory: Directory.Data });
    return Capacitor.convertFileSrc(uri);
  }
}
