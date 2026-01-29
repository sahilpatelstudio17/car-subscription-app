import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Cars from '../views/Cars.vue'
import SubscriptionPlans from '../views/SubscriptionPlans.vue'
import CarSwap from '../views/CarSwap.vue'
import Profile from '../views/Profile.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/cars',
    name: 'Cars',
    component: Cars
  },
  {
    path: '/plans',
    name: 'SubscriptionPlans',
    component: SubscriptionPlans
  },
  {
    path: '/swap',
    name: 'CarSwap',
    component: CarSwap
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router