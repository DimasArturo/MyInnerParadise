export interface Tour {
  id: number;
  title: string;
  description: string;
  durationHours: number;
  price: number; // MXN
  oldPrice?: number; // para tachado
  rating: number; // 0-5
  reviews: number;
  category: 'Aventura' | 'Parques' | 'Arqueología' | 'Acuático' | 'Nocturno';
  thumb: string; // URL imagen
  badge?: 'Más vendido' | 'Nuevo' | 'Descuento';
};