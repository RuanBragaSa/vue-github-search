<template>
  <v-card width="800" height="400" class="card-principal"
    style="background: linear-gradient(135deg, #181b20 0%, #2b2d31 100%); border: 2px solid #2b2d31">
    <v-row>
      <v-col class="card-lado-esquerdo d-flex flex-column align-center justify-center gap-4">
        <div class="circular-profile">
          <v-img :src="avatar" class="foto-perfil-buscado" cover></v-img>
        </div>
        <v-btn style="background-color: #14161a; color: white;" prepend-icon="mdi-export-variant"
          @click="$emit('ver-no-git', arroba)">
          Ver no GitHub</v-btn>
      </v-col>
      <v-col class="card-lado-direito d-flex flex-column justify-space-between py-4">
        <div>
          <h2>{{ nome }}</h2>
          <p class="mb-2">@{{ arroba }}</p>
          <p>{{ bio }}</p>
        </div>
        <div class="d-flex justify-space-around">
          <v-card class="mini-card-repositorio" @click="$emit('ver-repos', arroba)">
            <v-icon size="32" color="#4a90f2" class="mb-2">
              mdi-book-open-blank-variant-outline
            </v-icon>
            <strong>{{ repositorio }}</strong>
            <div>Repositórios</div>
          </v-card>
          <v-card class="mini-card-seguidores" @click="$emit('ver-seguidores', arroba)">
            <v-icon size="32" color="#5c5ef2" class="mb-2">
              mdi-account-multiple
            </v-icon>
            <strong>{{ seguidores }}</strong>
            <div>Seguidores</div>
          </v-card>
          <v-card class="mini-card-seguindo" @click="$emit('ver-seguindo', arroba)">
            <v-icon size="32" color="#7c3aee" class="mb-2">
              mdi-account-multiple-outline
            </v-icon>
            <strong>{{ seguindo }}</strong>
            <div>Seguindo</div>
          </v-card>
        </div>
        <div class="d-flex align-center">
          <v-icon size="20" color="#9da4aa" class="mr-2">
            mdi-calendar-account
          </v-icon>
          <p>Membro desde {{ createdAt }}</p>
        </div>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup>

  const props = defineProps([
    'avatar',
    'nome',
    'arroba',
    'bio',
    'repositorio',
    'seguidores',
    'seguindo',
    'createdAt'
  ])

</script>

<style scoped>
  .card-principal {
    margin-top: 30px;
  }

  p {
    font-size: 20px;
    color: #9da4aa;
  }

  .circular-profile {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    overflow: hidden;
    border: 3px solid #22314c;
    position: relative;
  }

  .circular-profile :deep(.v-img__img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  h2 {
    font-size: 36px;
    color: white;
  }

  .mini-card-repositorio,
  .mini-card-seguidores,
  .mini-card-seguindo {
    width: 110px;
    height: 120px;
    background-color: #27282c;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    color: #9da4aa;
  }

  strong {
    font-size: 26px;
    color: white;
  }

  .card-lado-esquerdo {
    height: 400px;
    padding: 20px 0 0 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 30px;
  }
</style>