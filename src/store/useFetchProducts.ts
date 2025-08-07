import { create } from "zustand";

export type Products = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

type FetchProductos = {
  products: Products[];
  isLoading: boolean;
  error: string | null;
  fetchProductsApi: () => Promise<void>;
};

export const useFetchProductos = create<FetchProductos>((set) => ({
  products: [],
  isLoading: false,
  error: null,
  fetchProductsApi: async () => {
    set({ isLoading: true, error: null });
    try {
      const url = "https://fakestoreapi.com/products";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(
          `Error ${response.status} Fallo en la conexión con la API de productos 😓`
        );
      }

      const data = await response.json();

      set({ products: data, isLoading: false });
    } catch (error: unknown) {
      if (error instanceof Error) {
        set({ error: error.message, isLoading: false });
      } else {
        set({ error: "Ocurrio un error desconocido", isLoading: false });
      }
    }
  },
}));
