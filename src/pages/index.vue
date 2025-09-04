<template>
  <v-app>
    <v-main class="d-flex flex-column align-center"
      style="background:linear-gradient(135deg, #0d0d12 0%, #101827 50%, #1a1033 100%) ; height: 100vh;">
      <h1 class="titulo">
        <v-icon icon="mdi-github" class="icon mr-2" /> GitHub Explorer
      </h1>
      <p class="mb-6">Descubra perfis e informações de desenvolvedores no GitHub</p>

      <AppTextField v-model="pesquisa" @buscar="pesquisar" :key="buscaRealizada" />

      <div v-if="!buscaRealizada" class="placeholder">
        <v-icon class="github-icon">mdi-github</v-icon>
        <span>Faça uma busca para começar</span>
      </div>

      <AppNotFoundCard v-else-if="usuarioNaoEncontrado" />

      <AppCard v-else-if="user.arroba" v-bind="user" @ver-no-git="verNoGit" @ver-repos="verRepos"
        @ver-seguidores="verSeguidores" @ver-seguindo="verSeguindo" />
    </v-main>
  </v-app>
</template>

<script setup>
  import { ref } from 'vue';
  import userApi from '@/api/userApi';

  const pesquisa = ref('')
  const buscaRealizada = ref(false)
  const usuarioNaoEncontrado = ref(false)

  const user = ref({
    avatar: '',
    nome: '',
    arroba: '',
    bio: '',
    repositorio: 0,
    seguidores: 0,
    seguindo: 0,
    createdAt: ''
  })

  const getUser = async (usuario) => {
    buscaRealizada.value = true
    usuarioNaoEncontrado.value = false

    try {
      const users = await userApi.getUser(usuario)

      if (!users || !users.login) {
        usuarioNaoEncontrado.value = true
        user.value = {
          avatar: '',
          nome: '',
          arroba: '',
          bio: '',
          repositorio: 0,
          seguidores: 0,
          seguindo: 0,
          createdAt: ''
        }
        return
      }

      user.value = {
        avatar: users.avatar_url,
        nome: users.name || users.login,
        arroba: users.login,
        bio: users.bio || 'Sem biografia',
        repositorio: users.public_repos,
        seguidores: users.followers,
        seguindo: users.following,
        createdAt: new Date(users.created_at).toLocaleDateString('pt-BR')
      }
    } catch (error) {
      usuarioNaoEncontrado.value = true
      console.error('Erro ao buscar usuário:', error)
    }
  }

  const pesquisar = (nomeUsuario) => {
    if (nomeUsuario.trim()) {
      getUser(nomeUsuario.trim())
    }
  }

  const verNoGit = (login) => {
    window.open(`https://github.com/${login}`, '_blank', 'noopener,noreferrer')
  }

  const verRepos = (login) => {
    window.open(`https://github.com/${login}?tab=repositories`, '_blank', 'noopener,noreferrer')
  }

  const verSeguidores = (login) => {
    window.open(`https://github.com/${login}?tab=followers`, '_blank', 'noopener,noreferrer')
  }

  const verSeguindo = (login) => {
    window.open(`https://github.com/${login}?tab=following`, '_blank', 'noopener,noreferrer')
  }
</script>

<style scoped>

  .titulo {
    background: linear-gradient(90deg, #4a90f2, #7c3aee);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    width: fit-content;
    font-size: 50px;
    margin-top: 50px;
    margin-bottom: 30px;
  }

  p {
    font-size: 20px;
    color: #9da4aa;
  }

  .icon {
    background: linear-gradient(90deg, #4a90f2);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    width: fit-content;
  }

  .placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    color: #aaa;
    margin-top: 2rem;
    font-size: 1.2rem;
  }

  .github-icon {
    font-size: 2rem;
    color: #fff;
    animation: float 2s ease-in-out infinite;
  }

  @keyframes float {
    0% {
      transform: translateY(0);
    }

    50% {
      transform: translateY(-6px);
    }

    100% {
      transform: translateY(0);
    }
  }
</style>