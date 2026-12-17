import RegisterComponent from '../components/RegisterComponent.vue'
import HomeView from '../views/HomeView.vue'
import LoginView from "../views/LoginView.vue";
import RaceView from "../views/RaceView.vue";

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
  }
}

export const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { title: 'Home', requiresAuth: false },
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterComponent,
    meta: { title: 'Register', requiresAuth: false },
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { title: 'Login', requiresAuth: false },
  },
  {
    path: '/races',
    name: 'Races',
    component: RaceView,
    meta: { title: 'Races', requiresAuth: true },
  },
  // Dynamic route example
  {
    path: '/dynamic/:id',
    name: 'Dynamic Page',
    component: HomeView,
    meta: { title: 'Page #', requiresAuth: true },
  }
]