<template>
  <div class="container mt-5">
    <h1 class="text-center mb-4">Car Catalog</h1>

    <!-- Filters -->
    <div class="row mb-4">
      <div class="col-md-4">
        <select class="form-control" v-model="filters.type">
          <option value="">All Types</option>
          <option value="SUV">SUV</option>
          <option value="Sedan">Sedan</option>
          <option value="Electric">Electric</option>
        </select>
      </div>
      <div class="col-md-4">
        <select class="form-control" v-model="filters.brand">
          <option value="">All Brands</option>
          <option value="Toyota">Toyota</option>
          <option value="Honda">Honda</option>
          <option value="Tesla">Tesla</option>
        </select>
      </div>
      <div class="col-md-4">
        <select class="form-control" v-model="filters.availability">
          <option value="">All Availability</option>
          <option value="true">Available</option>
          <option value="false">Unavailable</option>
        </select>
      </div>
    </div>

    <!-- Car Grid -->
    <div class="row">
      <div class="col-md-4" v-for="car in filteredCars" :key="car.id">
        <CarCard :car="car" />
      </div>
    </div>
  </div>
</template>

<script>
import CarCard from '../components/CarCard.vue'

export default {
  name: 'Cars',
  components: {
    CarCard
  },
  data() {
    return {
      filters: {
        type: '',
        brand: '',
        availability: ''
      },
      cars: [
        {
          id: 1,
          image: '/images/img-1.png',
          model: 'Toyota Camry',
          type: 'Sedan',
          brand: 'Toyota',
          available: true
        },
        {
          id: 2,
          image: '/images/img-2.png',
          model: 'Honda Civic',
          type: 'Sedan',
          brand: 'Honda',
          available: true
        },
        {
          id: 3,
          image: '/images/img-3.png',
          model: 'Tesla Model 3',
          type: 'Electric',
          brand: 'Tesla',
          available: false
        },
        {
          id: 4,
          image: '/images/img-1.png',
          model: 'Toyota RAV4',
          type: 'SUV',
          brand: 'Toyota',
          available: true
        }
      ]
    }
  },
  computed: {
    filteredCars() {
      return this.cars.filter(car => {
        return (!this.filters.type || car.type === this.filters.type) &&
               (!this.filters.brand || car.brand === this.filters.brand) &&
               (!this.filters.availability || car.available.toString() === this.filters.availability)
      })
    }
  }
}
</script>

<style scoped>
/* Styles */
</style>