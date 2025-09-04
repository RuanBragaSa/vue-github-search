<template>
  <v-card class="notfound-card shake" width="350" height="250" elevation="5" rounded>
    <div class="content">
      <v-icon icon="mdi-robot-dead-outline" size="60" color="#f44336" />
      <p class="message">Usuário não encontrado</p>
    </div>
  </v-card>
</template>

<script setup>
</script>

<style scoped>
  .notfound-card {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    background: rgba(40, 40, 40, 0.6);
    backdrop-filter: blur(5px);
    color: white;
    transition: background-color 0.3s ease;
  }


  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }

  .message {
    color: white;
    font-weight: bold;
    margin: 0;
  }

  .shake {
    animation: shake-color 0.6s ease-in-out, shake-move 0.6s ease-in-out;
  }

  @keyframes shake-move {
    0% {
      transform: translateX(0);
    }

    10% {
      transform: translateX(-8px);
    }

    20% {
      transform: translateX(8px);
    }

    30% {
      transform: translateX(-6px);
    }

    40% {
      transform: translateX(6px);
    }

    50% {
      transform: translateX(-4px);
    }

    60% {
      transform: translateX(4px);
    }

    70% {
      transform: translateX(-2px);
    }

    80% {
      transform: translateX(2px);
    }

    90% {
      transform: translateX(-1px);
    }

    100% {
      transform: translateX(0);
    }
  }

  @keyframes shake-color {
    0% {
      background-color: rgba(40, 40, 40, 0.6);
    }

    50% {
      background-color: rgba(244, 67, 54, 0.4);
    }

    100% {
      background-color: rgba(40, 40, 40, 0.6);
    }
  }
</style>