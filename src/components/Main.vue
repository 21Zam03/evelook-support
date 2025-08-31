<template>
  <div class="flex text-black bg-white p-4 w-1/2 flex-col gap-4 rounded-lg h-full">
    <div class="text-center">
      <p>REGISTRO</p>
    </div>
    <div class="flex justify-between gap-4">
      <div class="w-1/2">
        <v-textarea v-model="description" label="Descripcion" variant="outlined" color="orange"></v-textarea>
        <v-select
          v-model="type"
          label="Tipo"
          :items="['Jean', 'Blusa', 'Saco', 'Polo', 'Camisa', 'Jogger', 'Pijama', 'Falda', 'Vestido', 'Pantalon', 'Minifalda', 'Top']"
          variant="outlined"
          color="orange"
        ></v-select>
        <v-text-field v-model="price" label="Precio" variant="outlined" type="number" color="orange"></v-text-field>
        <v-select
          v-model="color"
          label="Color"
          :items="['Negro', 'Blanco', 'Gris', 'Rojo', 'Amarillo', 'Anaranjado', 'Azul', 'Verde', 'Marrón', 'Beige']"
          variant="outlined"
          color="orange"
        ></v-select>
        <v-text-field v-model="location" label="Dirección de tienda" variant="outlined" color="orange"></v-text-field>
      </div>
      <div class="w-1/2">
        <v-select
          v-model="season"
          label="Estación"
          :items="['Verano', 'Otoño', 'Invierno', 'Primavera']"
          variant="outlined"
          color="orange"
        ></v-select>
        <v-radio-group v-model="sizeType" inline label="Tipo de talla" color="orange">
          <v-radio label="Talla Numerica" value="t-n"></v-radio>
          <v-radio label="Talla a letra" value="t-l"></v-radio>
        </v-radio-group>
        <v-select
          v-if="sizeType == 't-n'"
          v-model="size"
          label="Talla - n"
          :items="['26', '28', '30', '32', '34', '36']"
          variant="outlined"
          color="orange"
        ></v-select>
        <v-select
          v-if="sizeType == 't-l'"
          v-model="size"
          label="Talla - l"
          :items="['S', 'M', 'L', 'XL', 'XXL']"
          variant="outlined"
          color="orange"
        ></v-select>
        <v-text-field v-model="brand" label="Marca" variant="outlined" color="orange"></v-text-field>
        <v-select
          v-model="genre"
          label="Genero"
          :items="['F', 'M']"
          variant="outlined"
          color="orange"
        ></v-select>
        <v-file-input
          v-model="files"
          :show-size="1000"
          color="orange"
          label="File input"
          placeholder="Select your files"
          prepend-icon="mdi-paperclip"
          variant="outlined"
          counter
          multiple
        >
          <template v-slot:selection="{ fileNames }">
            <template v-for="(fileName, index) in fileNames" :key="fileName">
              <v-chip
                v-if="index < 2"
                class="me-2"
                color="deep-purple-accent-4"
                size="small"
                label
              >
                {{ fileName }}
              </v-chip>

              <span
                v-else-if="index === 2"
                class="text-overline text-grey-darken-3 mx-2"
              >
                +{{ files.length - 2 }} File(s)
              </span>
            </template>
          </template>
        </v-file-input>
      </div>
    </div>
    <div class="flex">
      <!-- Previews -->
      <div class="d-flex flex-wrap mt-4" v-if="imagePreviews.length">
        <div
          v-for="(src, index) in imagePreviews"
          :key="index"
          class="ma-2"
          style="width: 150px; height: 150px; overflow: hidden; border: 1px solid #ccc; border-radius: 8px;"
        >
          <img :src="src" alt="preview" style="width: 100%; height: 100%; object-fit: cover;" />
        </div>
      </div>
    </div>
    <div class="flex justify-center">
      <button @click="registerCloth()" :disabled="!isFormValid()" class="bg-orange-500 text-white rounded-3xl py-3 px-6">Registrar</button>
    </div>
  </div>
</template>
<script>
import MaintenanceService from '../services/MaintenanceService'

export default {
  name: "Main",
  data() {
    return {
      sizeType: null,
      files: [],
      
      description: null,
      price: null,
      type: null,
      color: null,
      location: null,
      season: null,
      size: null,
      brand: null,
      genre: null,
    }
  },
  computed: {
    imagePreviews() {
      if (!this.files) return []
      return Array.from(this.files)
        .filter(file => file.type.startsWith('image/'))
        .map(file => URL.createObjectURL(file))
    }
  },
  watch: {
    // Liberar URLs anteriores para evitar memory leaks
    files(newFiles, oldFiles) {
      if (oldFiles) {
        oldFiles.forEach(file => {
          const url = URL.createObjectURL(file)
          URL.revokeObjectURL(url)
        })
      }
    }
  },
  methods: {
    async registerCloth() {
      const clothDto = {
        description: this.description,
        price: this.price,
        type: this.type,
        color: this.color,
        location: this.location,
        season: this.season,
        size: this.size,
        brand: this.brand,
        genre: this.genre,
        images: this.files
      };

      try {
        const response = await MaintenanceService.createCloth(clothDto);
        console.log('Prenda creada:', response);
      } catch (error) {
        console.error('Error al enviar el formulario:', error);
      }

    },
    isFormValid() {
      return (
        this.description?.toString().trim() &&
        this.price !== null &&
        parseFloat(this.price) > 0 &&
        this.type &&
        this.color &&
        this.location &&
        this.season &&
        this.size &&
        this.brand &&
        this.genre &&
        this.files.length > 0
      )
    }
  }
}
</script>
<style>
  
</style>