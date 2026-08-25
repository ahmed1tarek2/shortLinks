// vite.config.js
export default {
  server: {
    proxy: {
      "/shorten-api": {
        target: "https://ulvis.net",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/shorten-api/, "/api.php"),
      },
    },
  },
};
