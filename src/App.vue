<template>
<router-view></router-view>
</template>

<script>

export default {
  name: 'App',

}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;

}
body{
  margin: 0;
  padding: 0;
}
.main input{
    width: 300px;
    height: 40px;
    display: block;
    border: 1px solid skyblue;
    margin-left:auto ;
    margin-right:auto ;
    margin-bottom: 30px;
    padding-left: 20px;
}
.main button{
      width: 300px;
    height: 40px;
    display: block;
    border: 1px solid skyblue;
    margin-left:auto ;
    margin-right:auto ;
    margin-bottom: 30px;
    background-color: skyblue;
    color: white;
    cursor: pointer;
}
</style>
