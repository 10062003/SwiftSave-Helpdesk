import type { Caso } from "../types/caso";

const API_URL = "http://localhost:8000/casos";

export async function getCasos(): Promise<Caso[]> {
  const response = await fetch(`${API_URL}/list`);
  if (!response.ok) {
    throw new Error("Error al obtener casos");
  }
  const result = await response.json();
  return result.data || [];
}

export async function crearCaso(caso: {
  cliente: string;
  documento: number;
  email: string;
  monto_inicial: number;
  estado: string;
  _id: "";
  fecha_creacion: string;
}): Promise<Caso> {
  const response = await fetch(`${API_URL}/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(caso),
  });

  if (!response.ok) {
    throw new Error("Error al crear caso");
  }

  const result = await response.json();
  return result.data;
}

export async function updateEstadoCaso(
  id: string,
  nuevo_estado: string,
): Promise<Caso> {
  const response = await fetch(`${API_URL}/update_state`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: id,
      nuevo_estado: nuevo_estado,
    }),
  });

  if (!response.ok) {
    throw new Error("Error al actualizar estado");
  }

  const result = await response.json();
  return result.data;
}

export async function eliminarCaso(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/delete/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Error al eliminar caso");
  }
}
