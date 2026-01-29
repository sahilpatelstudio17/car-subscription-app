<template>
  <div class="container mt-5">
    <h1 class="text-center mb-4">Subscription Plans</h1>
    <div class="row">
      <div class="col-md-4" v-for="plan in plans" :key="plan.id">
        <PlanCard :plan="plan" />
      </div>
    </div>
  </div>
</template>

<script>
import PlanCard from '../components/PlanCard.vue'

export default {
  name: 'SubscriptionPlans',
  components: {
    PlanCard
  },
  data() {
    return {
      plans: [
        {
          id: 1,
          name: 'Basic',
          price: 299,
          swaps: 2,
          features: ['Access to sedan cars', '2 car swaps per month', '24/7 support']
        },
        {
          id: 2,
          name: 'Premium',
          price: 499,
          swaps: 5,
          features: ['Access to all car types', '5 car swaps per month', 'Priority support', 'Free maintenance']
        },
        {
          id: 3,
          name: 'Ultimate',
          price: 699,
          swaps: 10,
          features: ['Access to all cars', 'Unlimited swaps', 'VIP support', 'Free upgrades']
        }
      ]
    }
  }
}
</script>

<style scoped>
/* Styles */
</style>