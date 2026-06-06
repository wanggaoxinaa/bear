<template>
  <div class="container">
    <h2 class="title">经典角色大全</h2>
    <p style="color:#888;margin-bottom:25px;">点击角色卡片查看详细介绍与经典图片</p>
    <div class="role-list">
      <div
        v-for="char in characters"
        :key="char.id"
        class="role-card"
        @click="goToDetail(char.id)"
      >
        <div class="role-emoji">{{ char.emoji }}</div>
        <h3>{{ char.name }}</h3>
        <p>{{ char.shortDesc }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { characters } from '../data/characters.js'

export default {
  name: 'CharactersView',
  data() {
    return {
      characters
    }
  },
  methods: {
    goToDetail(id) {
      this.$router.push(`/character/${id}`)
    }
  }
}
</script>
