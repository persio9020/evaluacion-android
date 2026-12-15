import { Injectable } from '@angular/core';
import { Directory, Filesystem } from '@capacitor/filesystem';

@Injectable({
  providedIn: 'root',
})
export class PhotoStorageService {
  async guardarFotografia(uriOriginal: string): Promise<string> {
    const archivo = await Filesystem.readFile({
      path: uriOriginal,
    });

    const nombreArchivo = `foto_${Date.now()}.jpg`;
    const ruta = `fotografias/${nombreArchivo}`;

    await Filesystem.writeFile({
      path: ruta,
      data: archivo.data,
      directory: Directory.Data,
      recursive: true,
    });

    return ruta;
  }

  async obtenerUriFotografia(ruta: string): Promise<string> {
    const resultado = await Filesystem.getUri({
      path: ruta,
      directory: Directory.Data,
    });

    return resultado.uri;
  }
}
