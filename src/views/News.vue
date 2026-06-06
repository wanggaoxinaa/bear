<template>
  <div class="container">
    <h2 class="title">最新新闻资讯</h2>
    <p style="color:#888;margin-bottom:25px;">点击新闻标题在新标签页打开原始新闻页面</p>
    <div class="news-area">
      <ul>
        <li v-for="item in news" :key="item.id" @click="openLink(item.link)">
          ✨ {{ item.title }}
          <span style="font-size:12px;color:#999;margin-left:10px;">[{{ item.date }} · {{ item.source }}]</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { news } from '../data/news.js'

export default {
  name: 'NewsView',
  data() {
    return {
      news
    }
  },
  methods: {
    openLink(url) {
      if (url) {
        window.open(url, '_blank')
      }
    }
  }
}
</script>
