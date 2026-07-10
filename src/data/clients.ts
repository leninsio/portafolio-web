export type Client = {
  id: string;
  name: string;
  nameEs?: string;
  logo: string;
  testimonial: {
    quote: string;
    quoteEs: string;
  };
};

export const clients: Client[] = [
  {
    id: 'granados',
    name: 'Granados',
    nameEs: 'Granados',
    logo: '/clients/granados.png',
    testimonial: {
      quote:
        'Working with Lenin was easy. The store looks like us, and selling online stopped feeling complicated.',
      quoteEs:
        'Trabajar con Lenin fue fácil. La tienda se siente como nosotros, y vender online dejó de ser un dolor de cabeza.',
    },
  },
  {
    id: 'mas-por-tu-oro',
    name: 'Inversiones Más Por Tu Oro',
    nameEs: 'Inversiones Más Por Tu Oro',
    logo: '/clients/mas-por-tu-oro.png',
    testimonial: {
      quote:
        'Before, everything was messy. Now the team and clients finally see the same thing — clear and simple.',
      quoteEs:
        'Antes todo estaba desordenado. Ahora el equipo y los clientes ven lo mismo: claro y sin vueltas.',
    },
  },
  {
    id: 'inversiones-antotre',
    name: 'Inversiones Antotre',
    nameEs: 'Inversiones Antotre',
    logo: '/clients/inversiones-antotre.png',
    testimonial: {
      quote:
        'He understood how we work on the desk. The system just fits — we use it every day without drama.',
      quoteEs:
        'Entendió cómo trabajamos en la mesa. El sistema encaja: lo usamos todos los días sin drama.',
    },
  },
  {
    id: 'oro-de-lujo',
    name: 'Oro de Lujo',
    nameEs: 'Oro de Lujo',
    logo: '/clients/oro-de-lujo.png',
    testimonial: {
      quote:
        'Before, everything was scattered. Now the team works from one place and we waste less time chasing numbers.',
      quoteEs:
        'Antes todo estaba disperso. Ahora el equipo trabaja desde un solo lugar y perdemos menos tiempo buscando números.',
    },
  },
];
