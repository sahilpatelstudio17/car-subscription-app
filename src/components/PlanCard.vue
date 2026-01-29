<template>
  <div class="card mb-4">
    <div class="card-body text-center">
      <h5 class="card-title">{{ plan.name }}</h5>
      <h3 class="card-text">${{ plan.price }}/month</h3>
      <p class="card-text">{{ plan.swaps }} swaps per month</p>
      <ul class="list-unstyled">
        <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
      </ul>
      <button class="btn btn-primary" @click="choosePlan">Choose Plan</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PlanCard',
  props: {
    plan: {
      type: Object,
      required: true
    }
  },
  methods: {
    choosePlan() {
      alert(`Chosen plan: ${this.plan.name}`)
      // In real app, redirect to payment or subscription setup
    }
  }
}
</script>

<style scoped>
.card {
  height: 100%;
}
</style>