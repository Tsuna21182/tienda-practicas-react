import { create } from "zustand";

export type Cart = {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

type cartProducts = {
  cart: Cart[];
  addToCart: (product: Cart) => void;
  removeFromCart: (id: Cart["id"]) => void;
  clearCart: () => void;
  total: () => number;
};

export const useCartProducts = create<cartProducts>((set, get) => ({
  cart: [],
  addToCart: (product: Cart) =>
    set((state) => {
      const inCart = state.cart.some((item) => item.id === product.id);
      if (inCart) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                  price: item.price + item.price,
                }
              : item
          ),
        };
      }
      return { cart: [...state.cart, { ...product, quantity: 1 }] };
    }),
  removeFromCart: (id) => {
    set((state) => ({
      cart: state.cart.filter((product) => product.id !== id),
    }));
  },
  clearCart() {
    set({ cart: [] });
  },
  total: () =>
    get().cart.reduce((total, item) => total + item.price * item.quantity, 0),
}));
