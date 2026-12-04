
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const datos = await request.json();

    const { nombre, personas } = datos;

    if (typeof nombre !== 'string' || nombre.trim() === '') {
      return NextResponse.json(
        { error: 'El nombre es obligatorio.' },
        { status: 400 }
      );
    }

    if (
      typeof personas !== 'number' ||
      !Number.isInteger(personas) ||
      personas < 1 ||
      personas > 6
    ) {
      return NextResponse.json(
        { error: 'El número de personas debe estar entre 1 y 6.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        mensaje: 'Reserva recibida correctamente.',
        reserva: { nombre, personas },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'El cuerpo de la petición debe ser un JSON válido.' },
      { status: 400 }
    );
  }
}
