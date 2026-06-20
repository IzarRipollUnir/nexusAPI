import type { CoworkingSpace, Reservation } from '@/types';

type SpaceRow = {
  id: number;
  name: string;
  floor: number;
  capacity: number;
  description: string | null;
  is_occupied: boolean;
  occupied_by: string | null;
  occupied_start_time: string | null;
  occupied_end_time: string | null;
};

type ReservationRow = {
  id: number;
  user_id: number;
  space_id: number;
  space_name: string;
  start_time: string;
  end_time: string;
};

function mapSpace(row: SpaceRow): CoworkingSpace {
  return {
    id: row.id,
    name: row.name,
    floor: row.floor,
    capacity: row.capacity,
    features: [],
    description: row.description ?? '',
    occupied: row.is_occupied,
    reservedBy: row.occupied_by ?? undefined,
    startTime: row.occupied_start_time ?? undefined,
    endTime: row.occupied_end_time ?? undefined,
  };
}

function mapReservation(row: ReservationRow): Reservation {
  return {
    id: row.id,
    userId: row.user_id,
    spaceId: row.space_id,
    reservedBy: row.space_name,
    startTime: row.start_time,
    endTime: row.end_time,
    spaceName: row.space_name,
  };
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api/coworking${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers as Record<string, string>) },
    cache: 'no-store',
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Coworking API error: ${response.status} ${text}`);
  }
  return response.json() as Promise<T>;
}

export const coworkingService = {
  getSpaces: async (): Promise<CoworkingSpace[]> => {
    const json = await request<{ data: SpaceRow[] }>('/spaces');
    return json.data.map(mapSpace);
  },

  getReservations: async (userId: number): Promise<Reservation[]> => {
    const json = await request<{ data: ReservationRow[] }>(`/reservations?userId=${userId}`);
    return json.data.map(mapReservation);
  },

  createReservation: async (payload: { userId: number; spaceId: number; startTime: string; endTime: string }): Promise<void> => {
    await request('/reservations', { method: 'POST', body: JSON.stringify(payload) });
  },

  updateReservation: async (id: number, payload: { userId: number; spaceId: number; startTime: string; endTime: string }): Promise<void> => {
    await request(`/reservations/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  },

  deleteReservation: async (id: number): Promise<void> => {
    await request(`/reservations/${id}`, { method: 'DELETE' });
  },
};
