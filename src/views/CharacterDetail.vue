<template>
  <div class="detail-container">
    <button class="back-btn" @click="$router.push('/characters')">← 返回角色列表</button>

    <div v-if="character" class="detail-card">
      <!-- 角色头部信息 -->
      <div class="detail-header">
        <div class="detail-emoji">{{ character.emoji }}</div>
        <div>
          <h2>{{ character.name }}</h2>
          <p class="tagline">{{ character.tagline }}</p>
        </div>
      </div>

      <!-- 经典图片 -->
      <div class="detail-section">
        <h3>📸 经典图片</h3>
        <div class="image-grid">
          <img
            v-for="(img, index) in character.images"
            :key="index"
            :src="img"
            :alt="character.name + ' 图片 ' + (index + 1)"
            loading="lazy"
          />
        </div>
        <p class="link-tip">💡 以上为占位图，你可以替换为真实角色图片（在 src/data/characters.js 中修改 images 数组）</p>
      </div>

      <!-- 详细介绍 -->
      <div class="detail-section">
        <h3>📝 详细介绍</h3>
        <p>{{ character.detailDesc }}</p>
      </div>

      <!-- 外部链接 -->
      <div class="detail-section">
        <h3>🔗 了解更多</h3>
        <div class="external-links">
          <a
            v-for="(link, index) in character.externalLinks"
            :key="index"
            :href="link.url"
            target="_blank"
            class="external-link"
          >
            {{ link.label }}
          </a>
        </div>
      </div>
    </div>

    <div v-else class="detail-card" style="text-align:center;padding:60px;">
      <p style="color:#999;font-size:18px;">未找到该角色信息 😢</p>
      <button class="back-btn" style="margin-top:20px;" @click="$router.push('/characters')">返回角色列表</button>
    </div>
  </div>
</template>

<script>
import { characters } from '../data/characters.js'

export default {
  name: 'CharacterDetailView',
  data() {
    return {
      character: null
    }
  },
  created() {
    const id = this.$route.params.id
    this.character = characters.find(c => c.id === id) || null
  },
  watch: {
    '$route.params.id'(newId) {
      this.character = characters.find(c => c.id === newId) || null
    }
  }
}
</script>
