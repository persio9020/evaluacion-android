import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';
import type { SQLiteDBConnection } from '@capacitor-community/sqlite';

export interface Fotografia {
  id?: number;
  nombre: string;
  descripcion: string;
  ruta_fotografia: string;
  fecha_creacion?: string;
}

@Injectable({
  providedIn: 'root',
})
export class DatabaseService {
  private readonly sqlite = new SQLiteConnection(CapacitorSQLite);
  private db: SQLiteDBConnection | null = null;

  async inicializar(): Promise<void> {
    if (this.db) {
      return;
    }

    const db = await this.sqlite.createConnection('fotografias_db', false, 'no-encryption', 1, false);

    await db.open();
    console.log('SQLITE: base de datos abierta correctamente');

    await db.execute(`
      CREATE TABLE IF NOT EXISTS fotografias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        ruta_fotografia TEXT NOT NULL,
        fecha_creacion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);

    this.db = db;
    console.log('SQLITE: conexión inicializada');
  }

  async guardarFotografia(fotografia: Fotografia): Promise<void> {
    await this.inicializar();

    await this.db!.run(
      `INSERT INTO fotografias
       (nombre, descripcion, ruta_fotografia)
       VALUES (?, ?, ?)`,
      [fotografia.nombre, fotografia.descripcion, fotografia.ruta_fotografia],
    );
  }

  async listarFotografias(): Promise<Fotografia[]> {
    await this.inicializar();

    const resultado = await this.db!.query(`SELECT * FROM fotografias ORDER BY id DESC`);

    return (resultado.values ?? []) as Fotografia[];
  }

  async obtenerFotografia(id: number): Promise<Fotografia | null> {
    await this.inicializar();

    const resultado = await this.db!.query(`SELECT * FROM fotografias WHERE id = ?`, [id]);

    return (resultado.values?.[0] as Fotografia) ?? null;
  }
}
