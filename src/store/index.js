import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      links: [],

      clearLinks: () => set({ links: [] }),

      addLink: (link) =>
        set((state) => {
          const exist = state.links.find((item) => item === link);
          if (exist) {
            return {
              links: state.links.map((item) =>
                item === link ? { ...item, ...link } : item,
              ),
            };
          }
          return { links: [link, ...state.links] };
        }),

      toggleCopied: (link) =>
        set((state) => ({
          links: state.links.map((item) =>
            item === link
              ? { ...item, copied: true }
              : { ...item, copied: false },
          ),
        })),
    }),
    { name: "shortened-links" },
  ),
);
