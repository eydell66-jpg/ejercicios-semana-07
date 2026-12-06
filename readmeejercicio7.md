# Ejercicios Semana 7

Proyecto realizado con Next.js y TypeScript para practicar Route Handlers, bases de datos con Drizzle ORM y Server Actions.

## Tecnologías utilizadas

- Next.js
- TypeScript
- Drizzle ORM
- SQLite
- better-sqlite3
- Drizzle Kit
- Tailwind CSS

## Instalación y ejecución

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor:

```bash
npm run dev
```

La aplicación estará disponible en:

```text
http://localhost:3000
```

---

## Ejercicio 1. Route Handlers

Se han creado dos endpoints para practicar los métodos HTTP y las respuestas JSON.

### GET `/api/estado`

Devuelve información sobre el estado de la cafetería.

Respuesta:

```json
{
  "abierto": true,
  "cafesDisponibles": 4,
  "proximaCata": "2026-08-28"
}
```

Se puede comprobar desde el navegador:

```text
http://localhost:3000/api/estado
```

### POST `/api/reservas`

Recibe los datos de una reserva y comprueba que sean válidos.

Los campos necesarios son:

- `nombre`: obligatorio y debe ser un texto.
- `personas`: debe ser un número entero entre 1 y 6.

Si los datos son correctos, devuelve el código HTTP `201`.

Si los datos no son válidos, devuelve el código HTTP `400` con un mensaje de error.

**Prueba de reserva correcta en PowerShell:**

```powershell
$datos = @{
    nombre = "Ana"
    personas = 3
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/reservas" -Method POST -ContentType "application/json" -Body $datos
```

**Prueba de reserva incorrecta:**

```powershell
$datos = @{
    nombre = "Ana"
    personas = 8
} | ConvertTo-Json

try {
    Invoke-RestMethod -Uri "http://localhost:3000/api/reservas" -Method POST -ContentType "application/json" -Body $datos
}
catch {
    $respuesta = $_.Exception.Response
    $lector = New-Object System.IO.StreamReader($respuesta.GetResponseStream())
    $contenido = $lector.ReadToEnd()
    $lector.Close()

    Write-Host "Código HTTP:" ([int]$respuesta.StatusCode)
    Write-Host $contenido
}
```

---

## Ejercicio 2. Base de datos con Drizzle ORM

Se ha creado una base de datos SQLite utilizando Drizzle ORM y better-sqlite3.

La base de datos se encuentra en:

```text
data/tueste-norte.db
```

### Tabla `cafes`

| Campo | Descripción |
|---|---|
| id | Identificador autoincremental |
| nombre | Nombre del café |
| origen | País de origen |
| precio | Precio del café |
| tueste | Nivel de tueste: claro, medio u oscuro |

### Crear o actualizar las tablas

```bash
npx drizzle-kit push
```

### Insertar datos de prueba

El archivo `src/db/seed.ts` introduce cuatro cafés diferentes:

- Colombia Huila
- Brasil Cerrado
- Etiopía Yirgacheffe
- Guatemala Antigua

Ejecutar:

```bash
npx tsx src/db/seed.ts
```

### Consultas

El archivo `src/db/consultas.ts` realiza dos consultas:

1. Obtiene todos los cafés ordenados por precio de menor a mayor.
2. Obtiene únicamente los cafés cuyo nivel de tueste es medio.

Ejecutar:

```bash
npx tsx src/db/consultas.ts
```

### Comprobar la base de datos

Para abrir Drizzle Studio:

```bash
npx drizzle-kit studio
```

Desde Studio se pueden consultar las tablas y comprobar los registros insertados.

La carpeta `data/` está incluida en `.gitignore` para evitar subir la base de datos local al repositorio.

---

## Ejercicio 3. Server Actions y valoraciones

Se ha ampliado el esquema de la base de datos con una segunda tabla llamada `valoraciones`.

### Tabla `valoraciones`

| Campo | Descripción |
|---|---|
| id | Identificador autoincremental |
| nombre | Nombre de la persona |
| comentario | Texto de la valoración |
| puntuacion | Puntuación entre 1 y 5 |

Después de añadir la tabla se actualizaron los cambios en la base de datos con:

```bash
npx drizzle-kit push
```

### Página `/catas`

Se ha creado una página que muestra las valoraciones guardadas en la base de datos.

La página permite:

- Consultar las valoraciones existentes.
- Mostrar un mensaje cuando todavía no hay valoraciones.
- Enviar una nueva valoración mediante un formulario.

Las valoraciones se consultan directamente desde la base de datos utilizando Drizzle ORM.

### Server Action

El archivo `src/app/catas/actions.ts` contiene la función `guardarValoracion`.

Esta función:

1. Recibe los datos del formulario mediante `FormData`.
2. Comprueba que el nombre y el comentario no estén vacíos.
3. Comprueba que la puntuación sea un número entero entre 1 y 5.
4. Inserta la valoración en la base de datos.
5. Utiliza `revalidatePath('/catas')` para actualizar la página.

### Botón de envío con useFormStatus

Se ha creado un componente de cliente para controlar el estado del formulario.

El componente utiliza `useFormStatus` de `react-dom` para:

- Detectar cuándo se está enviando el formulario.
- Cambiar el texto del botón a «Enviando...».
- Desactivar el botón mientras se procesa el envío.

Así se evita que el usuario pueda pulsarlo repetidamente durante el envío.

### Apariencia del formulario

Se han añadido estilos en `src/app/globals.css` para mejorar la presentación de la página:

- Colores marrones y crema.
- Campos de formulario más visibles.
- Botón de envío con texto blanco y fondo marrón.
- Tarjetas para mostrar las valoraciones.
- Adaptación de los estilos a pantallas pequeñas.

### Comprobación

Acceder a:

```text
http://localhost:3000/catas
```

Enviar una valoración y comprobar que aparece en el listado.

También se ha comprobado que la valoración permanece guardada al actualizar la página.

---

## Estructura principal del proyecto

```text
ejercicios-semana-07/
├── data/
│   └── tueste-norte.db
├── drizzle/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── estado/
│   │   │   │   └── route.ts
│   │   │   └── reservas/
│   │   │       └── route.ts
│   │   ├── catas/
│   │   │   ├── page.tsx
│   │   │   ├── actions.ts
│   │   │   └── SubmitButton.tsx
│   │   ├── globals.css
│   │   └── layout.tsx
│   └── db/
│       ├── schema.ts
│       ├── seed.ts
│       └── consultas.ts
├── .gitignore
├── drizzle.config.ts
├── package.json
└── README.md
