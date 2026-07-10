export type Client = {
  id: string;
  name: string;
  nameEs?: string;
  logo: string;
};

export const clients: Client[] = [
  {
    id: 'granados',
    name: 'Granados',
    nameEs: 'Granados',
    logo: '/clients/granados.png',
  },
  {
    id: 'mas-por-tu-oro',
    name: 'Inversiones Más Por Tu Oro',
    nameEs: 'Inversiones Más Por Tu Oro',
    logo: '/clients/mas-por-tu-oro.png',
  },
  {
    id: 'inversiones-antotre',
    name: 'Inversiones Antotre',
    nameEs: 'Inversiones Antotre',
    logo: '/clients/inversiones-antotre.png',
  },
  {
    id: 'oro-de-lujo',
    name: 'Oro de Lujo',
    nameEs: 'Oro de Lujo',
    logo: '/clients/oro-de-lujo.png',
  },
];
