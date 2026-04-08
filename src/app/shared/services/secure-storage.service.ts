import { Injectable } from '@angular/core';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';

@Injectable({
  providedIn: 'root',
})
export class SecureStorageService {
  async set(key: string, value: any) {
    await SecureStoragePlugin.set({ key, value: JSON.stringify(value) });
  }

  async get(key: string): Promise<any> {
    try {
      const result = await SecureStoragePlugin.get({ key });
      return result.value ? JSON.parse(result.value) : null;
    } catch {
      return null;
    }
  }

  async remove(key: string) {
    await SecureStoragePlugin.remove({ key });
  }
}
