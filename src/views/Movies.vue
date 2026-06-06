<template>
  <div class="container">
    <h2 class="title">热门大电影</h2>
    <p style="color:#888;margin-bottom:25px;">点击链接按钮在新标签页打开相关资源页面</p>
    <div class="movie-box">
      <div
        v-for="movie in movies"
        :key="movie.id"
        class="movie-item"
      >
        <div style="text-align:center;">🎬</div>
        <h4>{{ movie.title }}</h4>
        <p>{{ movie.shortDesc }}</p>
        <p class="item-desc">{{ movie.detailDesc }}</p>
        <p style="font-size:12px;color:#ff8800;margin:8px 0;">
          {{ movie.year }}年上映
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px;">
          <a
            v-for="(link, idx) in movie.links"
            :key="idx"
            :href="link.url"
            target="_blank"
            class="external-link"
            style="font-size:12px;padding:5px 10px;"
            @click.stop
          >
            {{ link.label }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { movies } from '../data/movies.js'

export default {
  name: 'MoviesView',
  data() {
    return {
      movies
    }
  }
}
</script>
