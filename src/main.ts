import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { createMemoryHistory, createRouter } from 'vue-router'

import TopPage from './TopPage.vue'
import PostPage from './PostPage.vue'

const routes = [
  { path: '/', component: TopPage },
   { path: '/post', component: PostPage },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

createApp(App).use(router).mount('#app')
