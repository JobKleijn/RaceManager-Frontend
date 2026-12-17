<script setup lang="ts">
import {  useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute();

// Compute active class for desktop nav links
const isActiveHome = computed(() => route.path === '/');
const isActiveRegister = computed(() => route.path === '/register');
const isActiveHelloWorld = computed(() => route.path.startsWith('/hello/'));
const isActiveDynamicPage = computed(() => route.path.startsWith('/dynamic/'));

</script>


<template>
  <section id="center">
  <nav class="bg-neutral-primary w-full z-20 top-0 border-default">
    <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
      <!-- Logo -->
      <router-link to="/" class="flex items-center space-x-3 rtl:space-x-reverse">
        <img src="https://flowbite.com/docs/images/logo.svg" class="h-7" alt="Flowbite Logo" />
        <span class="self-center text-xl text-heading font-semibold whitespace-nowrap">Flowbite</span>
      </router-link>
      
      <!-- Mobile Menu Button -->
      <button data-collapse-toggle="navbar-dropdown" type="button" class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-dropdown" aria-expanded="false">
        <span class="sr-only">Open main menu</span>
        <svg class="w-6 h-6 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h14"/></svg>
      </button>
      
      <!-- Desktop Menu -->
      <div class="hidden w-full md:block md:w-auto" id="navbar-dropdown">
        <ul class="flex flex-col font-medium p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary">
          
          <!-- Home -->
          <li>
            <router-link 
              to="/" 
              class="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:p-0 font-medium"
              :class="[
                isActiveHome ? 'text-fg-brand' : 'text-heading',
                !isActiveHome ? 'hover:text-fg-brand' : ''
              ]"
            >Home</router-link>
          </li>
          
          <!-- Register -->
          <li>
            <router-link 
              to="/register" 
              class="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:p-0 font-medium"
              :class="[
                isActiveRegister ? 'text-fg-brand' : 'text-heading',
                !isActiveRegister ? 'hover:text-fg-brand' : ''
              ]"
            >Register</router-link>
          </li>
          
          <!-- Dropdown -->
          <li>
            <button id="dropdownNavbarButton" data-dropdown-toggle="dropdownNavbar" class="flex items-center justify-between w-full py-2 px-3 rounded font-medium md:w-auto hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:p-0 text-heading ">
              Dropdown
              <svg class="w-4 h-4 ms-1.5 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/></svg>
            </button>
            
            <!-- Dropdown menu -->
            <div id="dropdownNavbar" class="z-10 hidden bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44">
              <ul class="p-2 text-sm font-medium" aria-labelledby="dropdownNavbarButton">
                <li>
                  <router-link 
                    to="/" 
                    class="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded block font-medium"
                    :class="[
                      isActiveHome ? 'text-fg-brand' : 'text-body',
                      !isActiveHome ? 'hover:text-fg-brand' : ''
                    ]"
                  >Home</router-link>
                </li>
                <li>
                  <router-link 
                    to="/register" 
                    class="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded block font-medium"
                    :class="[
                      isActiveRegister ? 'text-fg-brand' : 'text-body',
                      !isActiveRegister ? 'hover:text-fg-brand' : ''
                    ]"
                  >Register</router-link>
                </li>
                <li>
                  <router-link 
                    to="/hello/hello" 
                    class="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded block font-medium"
                    :class="[
                      (isActiveHelloWorld || isActiveDynamicPage) ? 'text-fg-brand' : 'text-body',
                      !(isActiveHelloWorld || isActiveDynamicPage) ? 'hover:text-fg-brand' : ''
                    ]"
                  >Hello World</router-link>
                </li>
              </ul>
            </div>
          </li>
          
          <!-- Services (placeholder - needs a route) -->
          <li>
            <a href="#" class="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:p-0 md:dark:hover:bg-transparent font-medium text-heading hover:text-fg-brand">Services</a>
          </li>
          
          <!-- Pricing (placeholder - needs a route) -->
          <li>
            <a href="#" class="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:p-0 md:dark:hover:bg-transparent font-medium text-heading hover:text-fg-brand">Pricing</a>
          </li>
          
          <!-- Contact (placeholder - needs a route) -->
          <li>
            <a href="#" class="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:p-0 md:dark:hover:bg-transparent font-medium text-heading hover:text-fg-brand">Contact</a>
          </li>
          
          <!-- Dark Mode Switch -->
          <li><DarkModeSwitch /></li>
        </ul>
      </div>
    </div>
  </nav>
  </section>
</template>

<style scoped>

</style>