<template>
   <div class="anchor">
     <router-link to="/">Home</router-link>
    <router-link to="add">Add Resturant</router-link>
    <a  v-on:click="logout" href="#">Logout</a>
   </div>
</template>

<script>
export default {
    name:'HeaderComponent',
    
    methods:{
        logout(){
            localStorage.clear();
            this.$router.push({name:'login'})
        }
    }
}
</script>

<style>
.anchor{
    background-color: black;
    overflow: hidden;
    padding: 20px 0px;
}
.anchor a{
    padding: 14px 16px;
    margin: 5px;
    color: #f2f1f1f1;
    text-align: center;
    text-decoration: none;
    font-size: 17px;
}

.anchor a:hover{
    background: #ddd;
    color: #333;
}
</style>