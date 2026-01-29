<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <h3>Register</h3>
          </div>
          <div class="card-body">
            <form @submit.prevent="register">
              <div class="form-group">
                <label for="name">Name</label>
                <input type="text" class="form-control" id="name" v-model="name" required>
              </div>
              <div class="form-group">
                <label for="email">Email</label>
                <input type="email" class="form-control" id="email" v-model="email" required>
              </div>
              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input type="tel" class="form-control" id="phone" v-model="phone" required>
              </div>
              <div class="form-group">
                <label for="password">Password</label>
                <input type="password" class="form-control" id="password" v-model="password" required>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Register</button>
            </form>
            <p class="mt-3">Already have an account? <router-link to="/login">Login</router-link></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      name: '',
      email: '',
      phone: '',
      password: ''
    }
  },
  methods: {
    register() {
      // Simple mock register
      if (this.name && this.email && this.phone && this.password) {
        localStorage.setItem('user', JSON.stringify({
          name: this.name,
          email: this.email,
          phone: this.phone
        }))
        this.$router.push('/')
      }
    }
  }
}
</script>

<style scoped>
.card {
  margin-top: 50px;
}
</style>