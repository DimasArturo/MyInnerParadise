import { Tour } from "@/interfaces/Tours";
import yoga from '../../../img/yoga.jpg';
import meditacion from '../../../img/meditacion.jpg';


  const tours: Tour[] = [
    {
      id: 1,
      title: 'YOGA',
      description: 'El barco sale a las 15:30. Por favor, llegue antes de las 14:45 para registrarse en la marina de Plaza La Isla.',
      durationHours: 12,
      price: 1399,
      oldPrice: 1699,
      rating: 4.8,
      reviews: 2134,
      category: 'Arqueología',
      thumb: yoga,
      badge: 'Más vendido',
    },
    {
      id: 2,
      title: 'Xcaret Básico',
      description: 'Riviera Maya',
      durationHours: 10,
      price: 2499,
      rating: 4.7,
      reviews: 5321,
      category: 'Parques',
      thumb: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
      badge: 'Descuento',
    },
    {
      id: 3,
      title: 'Meditación Guiada',
      description: 'El barco sale a las 15:30. Por favor, llegue antes de las 14:45 para registrarse en la marina de Plaza La Isla',
      durationHours: 7,
      price: 1199,
      rating: 4.5,
      reviews: 1876,
      category: 'Acuático',
      thumb: meditacion,
      badge: 'Nuevo',
    },
    {
      id: 4,
      title: 'Tulum Ruinas + Playa',
      description: 'Tulum',
      durationHours: 8,
      price: 999,
      rating: 4.6,
      reviews: 2987,
      category: 'Arqueología',
      thumb: 'https://images.unsplash.com/photo-1520975922324-5159b55f3c56?q=80&w=1600&auto=format&fit=crop',
    },
    {
      id: 5,
      title: 'Xplor Aventura',
      description: 'Riviera Maya',
      durationHours: 9,
      price: 2899,
      rating: 4.8,
      reviews: 4012,
      category: 'Aventura',
      thumb: 'https://images.unsplash.com/photo-1520975682031-6de6a2f8ebd2?q=80&w=1600&auto=format&fit=crop',
    },
    {
      id: 6,
      title: 'Coco Bongo Gold Member',
      description: 'Cancún',
      durationHours: 5,
      price: 2499,
      rating: 4.4,
      reviews: 1432,
      category: 'Nocturno',
      thumb: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600&auto=format&fit=crop',
    },
  ];

  export { tours };