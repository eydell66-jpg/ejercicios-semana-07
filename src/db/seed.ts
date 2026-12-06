import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { cafes } from './schema';

const sqlite = new Database('data/tueste-norte.db');
const db = drizzle(sqlite);

db.delete(cafes).run();

db.insert(cafes).values([
  {
    nombre: 'Colombia Huila',
    origen: 'Colombia',
    precio: 12.50,
    tueste: 'medio',
  },
  {
    nombre: 'Brasil Cerrado',
    origen: 'Brasil',
    precio: 10.90,
    tueste: 'oscuro',
  },
  {
    nombre: 'Etiopía Yirgacheffe',
    origen: 'Etiopía',
    precio: 14.50,
    tueste: 'claro',
  },
  {
    nombre: 'Guatemala Antigua',
    origen: 'Guatemala',
    precio: 13.20,
    tueste: 'medio',
  },
]).run();

console.log('Se han insertado los cuatro cafés correctamente.');

sqlite.close();