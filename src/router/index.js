import { createRouter, createWebHistory } from "vue-router"
import HomePage from "../pages/HomePage.vue"
import LoginPage from "../pages/LoginPage.vue"
import RegisterPage from "../pages/RegisterPage.vue"
import PostDetailPage from "../pages/PostDetailPage.vue"
import ProfilePage from "../pages/ProfilePage.vue"
import NewsPage from "../pages/NewsPage.vue"
import CategoriesPage from "../pages/CategoriesPage.vue"
import AboutPage from "../pages/AboutPage.vue"
import ContactPage from "../pages/ContactPage.vue"

const routes = [
  { path: "/", component: HomePage },
  { path: "/news", component: NewsPage },
  { path: "/categories", component: CategoriesPage },
  { path: "/about", component: AboutPage },
  { path: "/contact", component: ContactPage },
  { path: "/login", component: LoginPage },
  { path: "/register", component: RegisterPage },
  { path: "/post/:id", component: PostDetailPage },
  { path: "/profile", component: ProfilePage }
]

export default createRouter({
  history: createWebHistory(),
  routes
})