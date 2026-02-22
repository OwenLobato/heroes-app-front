import { useQuery } from '@tanstack/react-query';
import { getHeroesByPageAction } from '../actions/get-heroes-by-page.action';

export const usePaginatedHero = (
  page: number,
  limit: number,
  category = 'all'
) => {
  return useQuery({
    queryKey: ['heroes', { page, limit, category }], // Es el espacio en memoria donde guardaremos el resultado de la peticion y como lucirá
    queryFn: () => getHeroesByPageAction(+page, +limit, category), // Funcion que quiero disparar cuando esto suceda
    staleTime: 1000 * 60 * 5, // Cuanto tiempo considera este resultado como fresco
  });
};
