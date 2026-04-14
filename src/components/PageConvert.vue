<template>
  <v-container class="py-8">

    <!-- CONTENIDO EXPORTABLE -->
    <div id="pagePDF">
      <v-card id="pdf-content" class="pa-6" elevation="4">
        <v-card-title class="text-h5">
          Reporte de Ejemplo
        </v-card-title>



        <v-divider class="my-4"></v-divider>

        <v-card-text>
          <p>
            Este bloque está diseñado para exportarse a PDF posteriormente.
          </p>

          <!-- Alert -->
          <v-alert type="info" variant="tonal" class="my-4">
            Este es un mensaje informativo dentro del reporte.
          </v-alert>

          <!-- Tabla -->
          <v-table>
            <thead>
              <tr>
                <th class="text-left">Nombre</th>
                <th class="text-left">Rol</th>
                <th class="text-left">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in users" :key="user.name">
                <td>{{ user.name }}</td>
                <td>{{ user.role }}</td>
                <td>{{ user.status }}</td>
              </tr>
            </tbody>
          </v-table>

          <!-- Lista -->
          <v-list class="mt-4">
            <v-list-item v-for="item in items" :key="item">
              {{ item }}
            </v-list-item>
          </v-list>
        </v-card-text>
      </v-card>
    </div>
    <!-- ACCIONES (NO EXPORTABLES) -->
    <div class="mt-6 d-flex ga-4">
      <v-btn 
        color="primary"
        
        @click="generarPDF()"
        >
        IMPRIMIR PDF
      </v-btn>

      <v-btn color="secondary" variant="outlined">
        Acción secundaria
      </v-btn>
    </div>

  </v-container>
</template>

<script setup>
import { ref } from 'vue'

import {convertHtmlPDF} from '../utilities/convert.js'




const users = ref([
  { name: 'Alejandro', role: 'Admin', status: 'Activo' },
  { name: 'María', role: 'Editor', status: 'Pendiente' },
  { name: 'Luis', role: 'Viewer', status: 'Inactivo' }
])

const items = ref([
  'Elemento 1',
  'Elemento 2',
  'Elemento 3'
])



const generarPDF = () => {
  convertHtmlPDF('pagePDF')
}

</script>

<style scoped>
#pdf-content {
  background: white !important;
  color: #000 !important;
}

/* 🔴 FIX CRÍTICO para html2canvas + Vuetify */
#pdf-content * {
  color: #000 !important;
  background-color: white !important;
  box-shadow: none !important;
}

/* Opcional */
.page-break {
  page-break-before: always;
}
</style>