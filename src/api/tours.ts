import type { CatalogosResponse, Tour } from '../types/app';

const API_URL = import.meta.env.VITE_API_URL;

export async function getCatalogos(): Promise<CatalogosResponse> {
  const response = await fetch(`${API_URL}/api/catalogos`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'No se pudieron cargar los catálogos');
  }

  return data;
}

export async function createTour(nombre: string): Promise<Tour> {
  const response = await fetch(`${API_URL}/api/tours`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nombre }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'No se pudo crear el tour');
  }

  return data.tour;
}