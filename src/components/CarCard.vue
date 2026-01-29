<template>
  <div class="gallery_box">
    <div class="gallery_img">
      <img :src="car.image" :alt="car.model">
    </div>
    <h3 class="types_text">{{ car.model }}</h3>
    <p class="looking_text">{{ car.type }}</p>
    <p class="looking_text" :class="{ 'text-danger': !car.available, 'text-success': car.available }">
      {{ car.available ? 'Available' : 'Unavailable' }}
    </p>
    <div class="read_bt">
      <router-link to="/cars" v-if="car.available">View Details</router-link>
      <span v-else>Unavailable</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CarCard',
  props: {
    car: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
/* Scoped styles */
</style>