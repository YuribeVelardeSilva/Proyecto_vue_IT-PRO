<template>
  <v-app>
    <!-- Barra superior -->
    <v-app-bar app color="red">
      <!-- Logo FI UNAM y Título -->
      <v-img 
        src="@/assets/escudoPie.png" 
        alt="Logo FI UNAM" 
        max-height="50" 
        max-width="50" 
        class="mr-1"
      />
      <v-toolbar-title>Programa de Salud Mental</v-toolbar-title>
      <v-spacer />

      <!-- Botones de navegación -->
      <v-btn text to="/inicio">Inicio</v-btn>
      <v-btn text to="/servicios">Servicios</v-btn>
      <v-btn text to="/contacto">Contacto</v-btn>
    </v-app-bar>

    <!-- Hero imagen Banner (pantalla completa) -->
    <v-img
      src="@/assets/Motivational Cartoon Figure with Heart and Inspiring Quote Post.png"
      alt="Hero Banner"
      height="100vh"
      cover
      class="mb-6"
    >
      <v-container
        class="fill-height d-flex flex-column align-center justify-center text-white text-center"
      >
      </v-container>
    </v-img>

    <h1 class="text-h2 font-weight-bold mb-4">
      Bienvenido al Programa de Salud Mental
    </h1>
    <p class="text-h5">Facultad de Ingeniería de la UNAM</p>

    <!-- Contenido dinámico -->
    <v-main>
      <router-view />
    </v-main>

    <!-- Footer -->
    <v-footer class="text-center d-flex flex-column ga-2 py-4" color="red">
      <div class="d-flex ga-3">
        <v-btn
          v-for="icon in icons"
          :key="icon"
          :icon="icon"
          density="comfortable"
          variant="text"
        ></v-btn>
      </div>

      <v-divider class="my-2" thickness="2" width="50"></v-divider>

      <div class="text-caption font-weight-regular opacity-60">
        Phasellus feugiat arcu sapien, et iaculis ipsum elementum sit amet. Mauris cursus commodo interdum.
      </div>

      <v-divider></v-divider>

      <div>
        {{ new Date().getFullYear() }} — <strong>Vuetify</strong>
      </div>
    </v-footer>
  </v-app>
</template>

<script setup>
const icons = ["mdi-facebook", "mdi-twitter", "mdi-instagram"];
</script>
