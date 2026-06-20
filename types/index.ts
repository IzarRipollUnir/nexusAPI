export type Book = {
  id: number;
  title: string;
  author: string;
  cover: string;
  price: number;
  year?: number;
  category?: string;
  ISBN?: string;
  description?: string;
};

export type Category = {
  id: number | string;
  name: string;
};

export type BookFilters = {
  categoryId?: string;
  q?: string;
  year?: number;
  type?: 'book' | 'magazine';
  author?: string;
  priceMax?: number;
};

export type CoworkingSpace = {
  id: number;
  name: string;
  floor: number;
  capacity: number;
  features: string[];
  description: string;
  occupied?: boolean;
  reservedBy?: string;
  startTime?: string;
  endTime?: string;
};

export type Reservation = {
  id: number;
  userId: number;
  spaceId: number;
  reservedBy: string;
  startTime: string;
  endTime: string;
  spaceName?: string;
};
