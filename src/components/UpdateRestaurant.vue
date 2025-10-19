<template>
      <header-components />
    <h1> welcome to UpdateRestaurant page</h1>

    
  <div class="form-wrapper">
    <form class="restaurant-form" @submit.prevent="addRestaurant">
      <h2 class="form-title">Add New Restaurant</h2>

      <div class="form-group">
        <label for="name">Restaurant Name</label>
        <input
          type="text"
          id="name"
          v-model="restaurant.name"
          placeholder="Enter restaurant name"
          required
        />
      </div>

      <div class="form-group">
        <label for="address">Address</label>
        <input
          type="text"
          id="address"
          v-model="restaurant.address"
          placeholder="Enter address"
          required
        />
      </div>

      <div class="form-group">
        <label for="contact">Contact No</label>
        <input
          type="text"
          id="contact"
          v-model="restaurant.contact"
          placeholder="Enter contact number"
          required
        />
      </div>

      <button v-on:click="updateRestaurant" class="submit-btn">
        Update Restaurant
      </button>
    </form>
  </div>
</template>

<script>

import axios from 'axios';
import HeaderComponents from './HeaderComponents.vue';

export default {
    name:'UpdateRestaurant',
     components:{
        HeaderComponents
    },
     data() {
    return {
      restaurant: {
        name: "",
        address: "",
        contact: "",
      },
    };
  },
  methods:{

    async updateRestaurant(){
const result = await axios.put("http://localhost:3000/restaurant/"+this.$route.params.id, {
        name: this.restaurant.name,
        address: this.restaurant.address,
        contact: this.restaurant.contact,
      });

      if (result.status === 200) {
        this.$router.push({ name: "Home" });
      }
    }
  },
  
  async mounted(){

    let user = localStorage.getItem('user-info');
    if(!user){
        this.$router.push({name:'Signup'})
    }
    const result = await axios.get('http://localhost:3000/restaurant/'+this.$route.params.id)
    console.warn(result.data)
    this.restaurant=result.data
  }
}
</script>


<style scoped>
/* Beautiful gradient background */
.form-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px 20px;
    background: linear-gradient(135deg, #f0fdf4, #e8f5e9);
    min-height: 80vh;
}

.form-wrapper label {
    text-align: left;
}

/* Page title styling */
.page-title {
    text-align: center;
    font-size: 2rem;
    color: #2e7d32;
    margin-top: 20px;
    font-weight: bold;
    letter-spacing: 1px;
    text-shadow: 1px 1px 3px rgba(46, 125, 50, 0.2);
    animation: fadeIn 1s ease-in-out;
}

/* Form card styling */
.restaurant-form {
    width: 100%;
    max-width: 460px;
    background: white;
    padding: 30px 35px;
    border-radius: 18px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    font-family: "Segoe UI", Tahoma, sans-serif;
    animation: slideUp 0.6s ease-out;
}

/* Title inside form */
.form-title {
    text-align: center;
    font-size: 1.6rem;
    color: #1b5e20;
    margin-bottom: 25px;
    font-weight: 700;
}

/* Input fields */
.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    font-weight: 600;
    margin-bottom: 6px;
    color: #333;
    font-size: 14px;
}

.form-group input {
    width: 100%;
    padding: 12px 14px;
    border: 1.5px solid #ddd;
    border-radius: 10px;
    font-size: 15px;
    background-color: #f9f9f9;
    transition: all 0.2s ease-in-out;
}

.form-group input:focus {
    outline: none;
    border-color: #4caf50;
    background: #ffffff;
    box-shadow: 0 0 6px rgba(76, 175, 80, 0.3);
}

/* Button styling */
.submit-btn {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, #4caf50, #2e7d32);
    color: white;
    font-size: 16px;
    font-weight: 600;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    transition: background 0.3s ease, transform 0.2s ease;
    box-shadow: 0px 4px 10px rgba(46, 125, 50, 0.3);
}

.submit-btn:hover {
    background: linear-gradient(135deg, #43a047, #1b5e20);
    transform: scale(1.03);
}

/* Animations */
@keyframes slideUp {
    from {
        transform: translateY(30px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}
</style>
