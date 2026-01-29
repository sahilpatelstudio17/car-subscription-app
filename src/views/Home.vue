<template>
  <div>
    <!-- Hero Section -->
    <div class="banner_section layout_padding">
      <div class="container">
        <div class="row">
          <div class="col-md-6">
            <div class="banner_taital_main">
              <h1 class="banner_taital">Subscribe. Drive. <br><span style="color: #fe5b29;">Swap.</span></h1>
              <p class="banner_text">Experience the future of car ownership with flexible subscriptions and easy car swaps.</p>
              <div class="btn_main">
                <router-link to="/plans" class="contact_bt">View Plans</router-link>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="banner_img"><img src="/images/banner-img.png" alt="Car"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Featured Cars Section -->
    <div class="gallery_section layout_padding">
      <div class="container">
        <div class="row">
          <div class="col-md-12">
            <h1 class="gallery_taital">Featured Cars</h1>
          </div>
        </div>
        <div class="gallery_section_2">
          <div class="row">
            <div class="col-md-4" v-for="car in featuredCars" :key="car.id">
              <CarCard :car="car" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CarCard from '../components/CarCard.vue'

export default {
  name: 'Home',
  components: {
    CarCard
  },
  data() {
    return {
      featuredCars: [
        {
          id: 1,
          image: '/images/img-1.png',
          model: 'Toyota Camry',
          type: 'Sedan',
          available: true
        },
        {
          id: 2,
          image: '/images/img-2.png',
          model: 'Honda Civic',
          type: 'Sedan',
          available: true
        },
        {
          id: 3,
          image: '/images/img-3.png',
          model: 'Tesla Model 3',
          type: 'Electric',
          available: false
        }
      ]
    }
  }
}
</script>

<style scoped>
/* Scoped styles if needed */
</style>