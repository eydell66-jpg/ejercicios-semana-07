import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { valoraciones } from '@/src/db/schema';
import { guardarValoracion } from './actions';

export default function Cataspage() {
    const sqlite = new Database('data/tueste-norte.db');
    const db = drizzle (sqlite);

    const listaValoraciones = db
        .select()
        .from(valoraciones)
        .all();

    sqlite.close();

    return (
        <main>
            <h1>Valoraciones de nuestras catas.</h1>
                { listaValoraciones.length === 0 ? (
                    <p>Todavía no hay valoraciones.</p>
                ) : (
                    listaValoraciones.map((valoracion) => (
                        <article key={valoracion.id}>
                            <h2>
                                {valoracion.nombre}
                            </h2>
                            <p>{valoracion.comentario}</p>
                            <p>Puntuación:{valoracion.puntuacion}</p>
                        </article>
                    ))
                )}
           <h2>Deja tu valoración</h2>

        <form action={guardarValoracion}>
            <div>
                <label htmlFor="nombre">Tu nombre:</label>
                <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        required
                />
            </div>

            <div>
                <label htmlFor="comentario">Tu comentario:</label>
                <textarea
                    id="comentario"
                    name="comentario"
                    required
                />
            </div>

            <div>
            <label htmlFor="puntuacion">Puntuación:</label>
                <select id="puntuacion" name="puntuacion" required>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>
            </div>

            <button type="submit">
                Enviar valoración
            </button>
</form>
      


        </main>
    );

}
