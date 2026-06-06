import { createRouter, createWebHashHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Characters from '../views/Characters.vue'
import CharacterDetail from '../views/CharacterDetail.vue'
import Movies from '../views/Movies.vue'
import Series from '../views/Series.vue'
import News from '../views/News.vue'
import Quotes from '../views/Quotes.vue'
import About from '../views/About.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/characters', name: 'Characters', component: Characters },
  { path: '/character/:id', name: 'CharacterDetail', component: CharacterDetail },
  { path: '/movies', name: 'Movies', component: Movies },
  { path: '/series', name: 'Series', component: Series },
  { path: '/news', name: 'News', component: News },
  { path: '/quotes', name: 'Quotes', component: Quotes },
  { path: '/about', name: 'About', component: About },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
