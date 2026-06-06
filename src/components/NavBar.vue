<template>
  <div class="nav">
    <div class="logo">🐻 熊出没</div>
    <ul>
      <li><router-link to="/">首页</router-link></li>
      <li><router-link to="/characters">角色介绍</router-link></li>
      <li><router-link to="/movies">大电影</router-link></li>
      <li><router-link to="/series">动画剧集</router-link></li>
      <li><router-link to="/news">新闻资讯</router-link></li>
      <li><router-link to="/quotes">经典语录</router-link></li>
      <li><router-link to="/about">关于我们</router-link></li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'NavBar'
}
</script>
