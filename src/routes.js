import { createWebHistory, createRouter } from "vue-router";

import HomeComponent from "./components/HomeComponent.vue";
import SignupComponent from "./components/SignupComponent.vue";
import LoginComponent from "./components/LoginComponent.vue";

import AddRestaurant from "./components/AddRestaurant.vue";
import UpdateRestaurant from "./components/UpdateRestaurant.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeComponent,
  },
  {
    path: "/signup",
    name: "Signup",
    component: SignupComponent,
  },
    {
    path: "/login",
    name: "login",
    component: LoginComponent,
  },

    {
    path: "/add",
    name: "AddRestaurant",
    component:AddRestaurant,
  },

    {
    path: "/update/:id",
    name: "UpdateRestaurant",
    component: UpdateRestaurant,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
