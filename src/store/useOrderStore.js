import { create } from "zustand";

const useOrderStore = create((set) => ({
  myOrders: [],

  addOrder: (order) =>
    set((state) => ({
      myOrders: state.myOrders.some((item) => item.id === order.id)
        ? state.myOrders
        : [...state.myOrders, order],
    })),

  removeOrder: (id) =>
    set((state) => ({
      myOrders: state.myOrders.filter((item) => item.id !== id),
    })),

  clearOrders: () => set({ myOrders: [] }),
}));

export default useOrderStore;