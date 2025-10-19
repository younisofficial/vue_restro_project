<template>
    <h1>Sign Up</h1>
<div class="main">
    
    <input type="text" v-model="name"  placeholder="Enter Name">
    <input type="email" v-model="email" placeholder="Enter Email">
    <input type="password" v-model="password" placeholder="Enter Password">

    <button v-on:click="signup">Submit</button>
    <router-link to="/login">Login</router-link>
</div>
</template>

<script>
import axios from 'axios';

export default {
    name:'SignupComponent',
  data(){
    return {
        name:'',
        email:'',
        password:'',
    }
    
  },methods:{
       async signup(){

           let result = await axios.post("http://localhost:3000/user",{
           email:this.email,
           password:this.password,
           name:this.name
           });
           console.warn(result)
           if(result.status==201){
            
            localStorage.setItem('user-info',JSON.stringify(result.data))
            this.$router.push({name:'Home'})
           }
        }
    },
    mounted(){
        let user = localStorage.getItem('user-info')
        if(user){
  this.$router.push({name:'Home'})
        }
    }
}
</script>

<style>
/* Container styling */
.main {
  max-width: 400px;
  margin: 50px auto;
  padding: 30px;
  background: linear-gradient(135deg, #6a11cb, #2575fc);
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  gap: 15px;
  animation: fadeIn 0.8s ease-in-out;
}

/* Heading */
h1 {
  text-align: center;
  font-size: 2rem;
  color: white;
  margin-bottom: 20px;
  text-shadow: 1px 1px 4px rgba(0,0,0,0.4);
}

/* Input styling */
input {
  padding: 12px;
  border: none;
  border-radius: 8px;
  outline: none;
  font-size: 1rem;
  transition: 0.3s ease;
  box-shadow: inset 0 0 5px rgba(0,0,0,0.1);
}

input:focus {
  box-shadow: 0 0 8px #ffffff, 0 0 15px rgba(37, 117, 252, 0.7);
  transform: scale(1.02);
}

/* Button styling */
button {
  background: white;
  color: #2575fc;
  font-weight: bold;
  border: none;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  font-size: 1rem;
}

button:hover {
  background: #2575fc;
  color: white;
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
}

/* Router link styling */
a {
  text-align: center;
  color: white;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.3s;
}

a:hover {
  color: #d1d1d1;
  text-decoration: underline;
}

/* Smooth fade-in animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
