import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      links: [],

      clearLinks: () => set({ links: [] }),

      addLink: (link) =>
        set((state) => {
          const exist = state.links.find((item) => item.id === link.id);
          if (exist) {
            return {
              links: state.links.map((item) =>
                item.id === link.id ? { ...item, ...link } : item,
              ),
            };
          }
          return { links: [link, ...state.links] };
        }),

      toggleCopied: (id) =>
        set((state) => ({
          links: state.links.map((item) =>
            item.id === id
              ? { ...item, copied: true }
              : { ...item, copied: false },
          ),
        })),
    }),
    { name: "shortened-links" },
  ),
);
