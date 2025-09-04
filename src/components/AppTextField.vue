<template>
  <div>
    <v-text-field v-model="pesquisa" variant="outlined" width="600" class="custom-border">
      <template v-slot:append-inner>
        <v-btn size="small" style="background: linear-gradient(135deg, #3c83f6 0%, #7c3aee 100%); color: white;"
          @click="pesquisar">
          <v-icon left>mdi-magnify</v-icon>
          Buscar
        </v-btn>
      </template>
    </v-text-field>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const emit = defineEmits(['buscar'])

  const pesquisa = ref("")

  const pesquisar = () => {
    emit('buscar', pesquisa.value)
  }
</script>

<style scoped>
  .custom-border :deep(.v-field__input) {
    color: white;
  }

  .custom-border :deep(.v-field__outline__start),
  .custom-border :deep(.v-field__outline__end) {
    border-color: #2b2d31 !important;
    color: #2b2d31 !important;
  }

  .custom-border :deep(.v-field) {
    background-color: #1a1d23 !important;
  }
</style>