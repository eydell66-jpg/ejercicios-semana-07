'use server';

import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { valoraciones } from '@/src/db/schema';
import { revalidatePath } from 'next/cache';

export async function guardarValoracion(formData: FormData) {
  const nombre = formData.get('nombre');
  const comentario = formData.get('comentario');
  const puntuacion = Number(formData.get('puntuacion'));

  if (
    typeof nombre !== 'string' ||
    nombre.trim() === '' ||
    typeof comentario !== 'string' ||
    comentario.trim() === '' ||
    !Number.isInteger(puntuacion) ||
    puntuacion < 1 ||
    puntuacion > 5
  ) {
    throw new Error('Los datos de la valoración no son válidos.');
  }

  const sqlite = new Database('data/tueste-norte.db');
  const db = drizzle(sqlite);

  db.insert(valoraciones).values({
    nombre: nombre.trim(),
    comentario: comentario.trim(),
    puntuacion,
  }).run();

  sqlite.close();

  revalidatePath('/catas');
}