async function save(userData) {
  // Simulación de base de datos
  return {
    id: Date.now(),
    ...userData
  };
}
module.exports = { save };