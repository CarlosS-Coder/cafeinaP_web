
import React from 'react';
import { CoffeeProfile, FAQItem, ServiceItem } from './types';

export const COFFEE_PROFILES: CoffeeProfile[] = [
  {
    id: 'lavado',
    name: 'Santa María',
    region: 'Santa María, Huila',
    elevation: '1600 - 1800 msnm',
    notes: 'Frutos rojos, Chocolate, Acidez balanceada',
    description: 'Nuestra puerta de entrada al mundo del café de especialidad. Es fácil de tomar, dulce y representa perfectamente el café suave lavado colombiano.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800',
    tag: 'Lavado'
  },
  {
    id: 'natural',
    name: 'Siete Soles',
    region: 'Acevedo, Huila',
    elevation: '1600 - 1800 msnm',
    notes: 'Fermentado, Cacao, Cuerpo complejo',
    description: 'Para clientes más conocedores. Un perfil fermentado con notas intensas a cacao y una complejidad que sorprende en cada taza.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    tag: 'Natural'
  },
  {
    id: 'honey',
    name: 'Pacamara (Temporada)',
    region: 'Varios (Alberto Martínez)',
    elevation: '2000 msnm',
    notes: 'Dulce de Leche, Avinado, Multilayered',
    description: 'Nuestra joya de temporada. Una variedad exótica con procesos experimentales para quienes buscan una experiencia sensorial de lujo.',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=800',
    tag: 'Temporada'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Coffee Sourcing',
    description: 'Encontramos el grano perfecto según tu perfil de cliente, con transparencia total en precios y origen.',
    icon: '🌍'
  },
  {
    title: 'Tostión a Pedido',
    description: 'Tostamos bajo demanda desde 1kg para asegurar máxima frescura en cada entrega (2-3 días hábiles).',
    icon: '🔥'
  },
  {
    title: 'Diseño y Branding',
    description: 'Creamos tu marca desde cero o adaptamos tu diseño actual a empaques premium personalizados.',
    icon: '🎨'
  },
  {
    title: 'Logística B2B',
    description: 'Manejo de inventarios, pedidos constantes y envíos nacionales e internacionales con aliados como DHL.',
    icon: '📦'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: '¿Cuál es el pedido mínimo (MOQ)?',
    answer: 'Nuestros pedidos inician desde solo 20-30 unidades, ideal para PYMES, eventos o marcas que están validando su mercado.'
  },
  {
    question: '¿El café tiene certificaciones legales?',
    answer: 'Sí, contamos con registro INVIMA para que puedas comercializar tu marca con total tranquilidad legal.'
  },
  {
    question: '¿Puedo enviar mi propio diseño?',
    answer: '¡Claro! Si ya tienes una etiqueta, nosotros nos encargamos de la impresión y el empaque. Si no, nuestro equipo de marketing puede diseñarla por ti.'
  },
  {
    question: '¿Cuánto tiempo tarda la producción?',
    answer: 'Una vez realizado el abono del 50%, tu café estará listo en un plazo aproximado de 2 semanas.'
  },
  {
    question: '¿Hacen envíos fuera de Medellín?',
    answer: 'Sí, realizamos envíos a nivel nacional y despachos internacionales coordinados según la necesidad del cliente.'
  }
];
