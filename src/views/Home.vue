<template>
  <div>
    <!-- 顶部横幅 -->
    <div class="banner">
      <h1>欢迎来到熊出没欢乐世界</h1>
      <p>国产经典国民动画 · 陪伴无数孩子的童年</p>
    </div>

    <!-- 主页内容 -->
    <div class="container">
      <h2 class="title">走进熊出没</h2>

      <div class="card">
        <h3>经典角色</h3>
        <p>认识熊大、熊二、光头强等深受喜爱的经典角色，了解他们的性格与故事。</p>
        <router-link to="/characters" class="more-btn">查看更多</router-link>
      </div>

      <div class="card">
        <h3>热门大电影</h3>
        <p>从《重返地球》到《伴我"熊芯"》，每一部大电影都带来全新的冒险与感动。</p>
        <router-link to="/movies" class="more-btn">查看更多</router-link>
      </div>

      <div class="card">
        <h3>经典动画剧集</h3>
        <p>回顾《探险日记》、《怪兽计划》等经典系列，重温森林里的欢乐日常。</p>
        <router-link to="/series" class="more-btn">查看更多</router-link>
      </div>

      <div class="card">
        <h3>最新资讯</h3>
        <p>获取熊出没最新的动画动态、周边产品和主题乐园信息。</p>
        <router-link to="/news" class="more-btn">查看更多</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>
