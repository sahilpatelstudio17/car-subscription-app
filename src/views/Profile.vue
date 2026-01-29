<template>
  <div class="container mt-5">
    <h1 class="text-center mb-4">User Profile</h1>

    <div class="row">
      <div class="col-md-6">
        <h3>User Information</h3>
        <div v-if="user">
          <p><strong>Name:</strong> {{ user.name }}</p>
          <p><strong>Email:</strong> {{ user.email }}</p>
          <p><strong>Phone:</strong> {{ user.phone }}</p>
        </div>
      </div>
      <div class="col-md-6">
        <h3>Active Subscription</h3>
        <p>Premium Plan - $499/month</p>
        <p>Swaps remaining: 3</p>

        <h3>Current Car</h3>
        <div v-if="currentCar">
          <CarCard :car="currentCar" />
        </div>

        <h3>Swap History</h3>
        <ul>
          <li>Toyota Camry → Honda Civic (Last month)</li>
          <li>Honda Civic → Toyota RAV4 (2 months ago)</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import CarCard from '../components/CarCard.vue'

export default {
  name: 'Profile',
  components: {
    CarCard
  },
  computed: {
    user() {
      return JSON.parse(localStorage.getItem('user') || 'null')
    },
    currentCar() {
      return {
        id: 1,
        image: '/images/img-1.png',
        model: 'Toyota Camry',
        type: 'Sedan',
        available: false
      }
    }
  }
}
</script>

<style scoped>
/* Styles */
</style>