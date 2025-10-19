<template>
  <header-components />
  <h1>hello {{ name }} this is home page</h1>
  <table class="restaurant-table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Contact</th>
        <th>Address</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in restaurant" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.contact }}</td>
        <td>{{ item.address }}</td>
        <td>
          <router-link :to="'/update/' + item.id" class="update-link">
            Update
          </router-link>
        </td>
        <td>
          <button v-on:click="deleteRestaurant(item.id)">
            Delete
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
import axios from 'axios';
import HeaderComponents from './HeaderComponents.vue';

export default {
  name: 'HomeComponent',
  components: {
    HeaderComponents
  },
  data() {
    return {
      name: '',
      restaurant: [],
    }
  },
  methods: {

    async deleteRestaurant(id) {
      let result = await axios.delete("http://localhost:3000/restaurant/" + id)
      console.warn(result)
      if (result.status == 200) {

        this.loadData();
      }
    },
   async loadData() {
      let user = localStorage.getItem('user-info')
      this.name = JSON.parse(user).name;
      if (!user) {
        this.$router.push({ name: 'Signup' })
      }
      let result = await axios.get("http://localhost:3000/restaurant")
      console.warn(result)
      this.restaurant = result.data
    }
  },

  async mounted() {

    this.loadData();
  }
}
</script>

<style scoped>
.restaurant-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  font-family: Arial, sans-serif;
}

.restaurant-table th,
.restaurant-table td {
  border: 1px solid #ddd;
  text-align: left;
  padding: 10px;
}

.restaurant-table th {
  background-color: #4CAF50;
  color: white;
  font-weight: bold;
}

.restaurant-table tr:nth-child(even) {
  background-color: #f9f9f9;
}

.restaurant-table tr:hover {
  background-color: #f1f1f1;
  cursor: pointer;
}

.update-link {
  display: inline-block;
  padding: 6px 14px;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  color: white;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease-in-out;
}

.update-link:hover {
  background: linear-gradient(135deg, #43e97b, #38f9d7);
  transform: scale(1.05);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.update-link:active {
  transform: scale(0.97);
}
</style>