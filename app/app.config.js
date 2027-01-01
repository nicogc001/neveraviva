// La versión web se publica en GitHub Pages bajo /neveraviva. Solo el flujo de
// publicación define EXPO_WEB_BASE_URL; en el móvil y en local no cambia nada.
module.exports = ({ config }) =>
  process.env.EXPO_WEB_BASE_URL
    ? { ...config, experiments: { ...config.experiments, baseUrl: process.env.EXPO_WEB_BASE_URL } }
    : config;
