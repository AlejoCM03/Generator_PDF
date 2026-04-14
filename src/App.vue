<template>
  <v-app>
    <v-main>
      <PageConvert />
    </v-main>
    <v-btn
      class="m-2"
      icon="mdi-theme-light-dark"
      location="top right"
      position="absolute"
      @click="$vuetify.theme.cycle()"
    />
  </v-app>
</template>

<script lang="ts" setup>
  import PageConvert from '@/components/PageConvert.vue'
</script>
