import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { asc, eq } from 'drizzle-orm';
import { cafes } from './schema';

const sqlite = new Database('data/tueste-norte.db');
const db = drizzle(sqlite);

//1 consultar todos los cafés ordenados por precio
const todosLosCafes = db
    .select()
    .from(cafes)
    .orderBy(asc(cafes.precio))
    .all();

    console.log('Todos los cafés ordenados por precio:');
    console.log(todosLosCafes);

//2 consultar solo los cafés de tueste medio
const cafesTuesteMedio = db
    .select()
    .from(cafes)
    .where(eq( cafes.tueste, 'medio'))
    .all();

    console.log('Cafés de tueste mdio:');
    console.log(cafesTuesteMedio);

    sqlite.close();
