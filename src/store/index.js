import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      links: [],

      clearLinks: () => set({ links: [] }),

      addLink: (link) =>
        set((state) => {
          const exist = state.links.find(
            (item) => item.original === link.original,
          );

          if (exist) {
            return {
              links: state.links.map((item) =>
                item.original === link.original ? { ...item, ...link } : item,
              ),
            };
          }

          return { links: [link, ...state.links] };
        }),

      toggleCopied: (original) =>
        set((state) => ({
          links: state.links.map((item) =>
            item.original === original
              ? { ...item, copied: true }
              : { ...item, copied: false },
          ),
        })),
    }),
    { name: "shortened-links" },
  ),
);
