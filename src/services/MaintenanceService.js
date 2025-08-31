import apiClient from "./ApiClient";

const MaintenanceService = {
  /**
   * Crea una nueva prenda enviando un formulario con texto e imágenes.
   * @param {Object} clothDto - Objeto con los datos del formulario.
   * @returns {Promise<Object>} La respuesta del backend.
   */
  async createCloth(clothDto) {
    try {
      const formData = new FormData();

      formData.append('description', clothDto.description);
      formData.append('price', clothDto.price);
      formData.append('type', clothDto.type);
      formData.append('color', clothDto.color);
      formData.append('location', clothDto.location);
      formData.append('season', clothDto.season);
      formData.append('size', clothDto.size);
      formData.append('brand', clothDto.brand);
      formData.append('genre', clothDto.genre);

      // Añadir imágenes (puede ser una o varias)
      for (const image of clothDto.images) {
        formData.append('images', image); // el mismo nombre que espera @RequestParam("images")
      }

      const response = await apiClient.post('/api/maintenance', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error al crear prenda:', error);
      throw error;
    }
  }
};

export default MaintenanceService;