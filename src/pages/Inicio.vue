<template>
  <div>
    <!-- Carrusel -->
    <v-container fluid class="pa-0">
      <v-carousel
        height="500"
        cycle
        hide-delimiter-background
        show-arrows="hover"
      >
        <v-carousel-item
          v-for="(item, i) in images"
          :key="i"
          :src="item.src"
        >
          <v-row
            class="fill-height"
            align="end"
            justify="center"
          >
            <div class="text-center bg-black bg-opacity-50 px-6 py-4 rounded-t-lg w-100">
              <h2 class="text-h5 white--text mb-2">{{ item.title }}</h2>
              <v-btn color="primary" variant="flat">
                {{ item.button }}
              </v-btn>
            </div>
          </v-row>
        </v-carousel-item>
      </v-carousel>
    </v-container>

    <!-- Contenido con aside -->
    <v-container class="my-10">
      <v-row>
        <!-- Columna principal -->
        <v-col cols="12" md="8">
          <h1>Cuidando tu mente con tecnología y empatía</h1>
          <p>
            Este es un espacio dedicado a la promoción de la salud mental y el bienestar emocional.
          </p>

          <!-- Botones principales -->
          <v-row dense class="mt-6">
            <v-col cols="12" sm="6" md="4" v-for="(btn, i) in mainButtons" :key="'main-'+i">
              <v-btn
                :color="btn.color"
                class="white--text"
                block
                large
                :to="btn.to"
              >
                {{ btn.label }}
              </v-btn>
            </v-col>
          </v-row>

          <p class="mt-6">
            La salud mental es un estado de bienestar mental que permite a las personas hacer frente a los momentos de estrés de la vida,
            desarrollar todas sus habilidades, poder aprender y trabajar adecuadamente y contribuir a la mejora de su comunidad.
            Es parte fundamental de la salud y el bienestar que sustenta nuestras capacidades individuales y colectivas
            para tomar decisiones, establecer relaciones y dar forma al mundo en el que vivimos.
            La salud mental es, además, un derecho humano fundamental.
          </p>
        </v-col>

        <!-- Aside columna lateral -->
        <v-col cols="12" md="4">
          <aside class="aside-card pa-4">
            <h3 class="mb-3">Accesos rápidos</h3>

            <v-row dense>
              <v-col cols="12" v-for="(btn, i) in asideButtons" :key="'aside-'+i">
                <v-btn
                  :color="btn.color"
                  class="white--text"
                  block
                  large
                  :to="btn.to"
                >
                  {{ btn.label }}
                </v-btn>
              </v-col>
            </v-row>

            <div class="mt-4">
              <h4>Contacto y ayuda</h4>
              <p>Si necesitas ayuda inmediata, comunícate con servicios locales o con profesionales.</p>
              <v-btn color="primary" block to="/contacto">Contactar</v-btn>
            </div>
          </aside>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: 'Inicio',
  data () {
    return {
      images: [
        { src: "https://picsum.photos/id/1018/1500/600", title: "Salud y Bienestar", button: "Leer más" },
        { src: "https://picsum.photos/id/1015/1500/600", title: "Prevención de la Violencia", button: "Ver detalles" },
        { src: "https://picsum.photos/id/1019/1500/600", title: "Protección y Cuidado Mental", button: "Explorar" }
      ],
      mainButtons: [
        { label: 'Identificar la depresión', to: '/identificar-depresion', color: 'deep-purple accent-4' },
        { label: 'Identificar la ansiedad', to: '/identificar-ansiedad', color: 'teal accent-4' },
        { label: 'Auxilios psicológicos', to: '/primeros-auxilios-psicologicos', color: 'pink accent-4' }
      ],
      asideButtons: [
        { label: 'Identificar la depresión', to: '/identificar-depresion', color: 'deep-purple accent-4' },
        { label: 'Identificar la ansiedad', to: '/identificar-ansiedad', color: 'teal accent-4' },
        { label: 'Primeros auxilios psicológicos', to: '/primeros-auxilios-psicologicos', color: 'pink accent-4' },
        { label: 'Prevención de la violencia', to: '/prevencion-violencia', color: 'pink accent-4' },
        { label: 'Protección y prevención del suicidio', to: '/proteccion-suicidio', color: 'orange darken-2' }
      ]
    }
  }
}
</script>

<style scoped>
.aside-card {
  background: #ffffff;
  border: 1px solid #eee;
  border-radius: 8px;
  position: sticky;
  top: 90px;
}

@media (max-width: 959px) {
  .aside-card {
    position: relative;
    top: auto;
    margin-top: 1rem;
  }
}
</style>
