import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import AboutPage from '../pages/AboutPage.vue'
import ExplorePage from '../pages/ExplorePage.vue'
import DetailPage from '../pages/DetailPage.vue'
import ContactPage from '../pages/ContactPage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage, meta: { title: 'SportMate — Cari Teman Olahraga' } },
  { path: '/tentang', name: 'about', component: AboutPage, meta: { title: 'Tentang SportMate' } },
  { path: '/cari-lawan', name: 'explore', component: ExplorePage, meta: { title: 'Cari Sesi Main Bareng' } },
  { path: '/detail/:id', name: 'detail', component: DetailPage, props: true, meta: { title: 'Detail Sesi Main' } },
  { path: '/kontak', name: 'contact', component: ContactPage, meta: { title: 'Hubungi Kami' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'SportMate'
})

export default router
