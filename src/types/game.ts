export interface Capacity {
  id: number;
  name: string;
  price: number | null;
}

export interface Game {
  id: number;
  slug: string;
  name: string;
  genre: string;
  image: string;
  featured: boolean;
  description: string;
  metacritic: number;
  trailerUrl: string;
  capacities: Capacity[];
}