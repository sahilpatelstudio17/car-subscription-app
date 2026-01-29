<template>
  <div class="container mt-5">
    <h1 class="text-center mb-4">Car Swap</h1>

    <div class="row">
      <div class="col-md-6">
        <h3>Current Car</h3>
        <div v-if="currentCar">
          <CarCard :car="currentCar" />
        </div>
        <div v-else>
          <p>No current car assigned.</p>
        </div>
      </div>
      <div class="col-md-6">
        <h3>Available Cars for Swap</h3>
        <div class="row">
          <div class="col-md-6" v-for="car in availableCars" :key="car.id">
            <CarCard :car="car" />
            <button class="btn btn-success mt-2" @click="swapCar(car)">Swap Car</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CarCard from '../components/CarCard.vue'

export default {
  name: 'CarSwap',
  components: {
    CarCard
  },
  data() {
    return {
      currentCar: {
        id: 1,
        image: '/images/img-1.png',
        model: 'Toyota Camry',
        type: 'Sedan',
        available: false
      },
      availableCars: [
        {
          id: 2,
          image: '/images/img-2.png',
          model: 'Honda Civic',
          type: 'Sedan',
          available: true
        },
        {
          id: 4,
          image: '/images/img-1.png',
          model: 'Toyota RAV4',
          type: 'SUV',
          available: true
        }
      ]
    }
  },
  methods: {
    swapCar(car) {
      if (confirm(`Are you sure you want to swap to ${car.model}?`)) {
        this.currentCar = car
        alert('Car swapped successfully!')
      }
    }
  }
}
</script>

<style scoped>
/* Styles */
</style>