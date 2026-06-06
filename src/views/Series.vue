<template>
  <div class="container">
    <h2 class="title">经典动画剧集</h2>
    <p style="color:#888;margin-bottom:25px;">点击链接按钮在新标签页打开相关资源页面</p>
    <div class="drama-list">
      <div
        v-for="item in series"
        :key="item.id"
        class="drama-item"
      >
        <strong style="display:block;margin-bottom:10px;font-size:16px;">{{ item.title }}</strong>
        <p style="font-size:13px;color:#888;margin-bottom:12px;">{{ item.shortDesc }}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;">
          <a
            v-for="(link, idx) in item.links"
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
import { series } from '../data/series.js'

export default {
  name: 'SeriesView',
  data() {
    return {
      series
    }
  }
}
</script>
