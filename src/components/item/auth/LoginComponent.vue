<script setup lang="ts">
import { backendUrl, chartDefault } from "@/Constants.vue";
import { ref } from "vue";
const email = ref("");
const password = ref("");

const api = backendUrl;
// const localapitest = "http://localhost:3001";

const err = ref("");
const isLoading = ref(false);

const login = async () => {
  isLoading.value = true;
  err.value = "";
  try {
    const response = await fetch(`${api}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    });
    if (response.status !== 200) {
      throw new Error("Email atau Password salah");
    }
    if (response.status === 200) {
      const data = await response.json();
      clearInput();
      localStorage.setItem("token", data.token);
      localStorage.setItem("theme", data.theme);
      window.location.href = "/home";

      // set default charts
      for (let i = 1; i <= 6; i++) {
        localStorage.setItem(
          `chart-${i}`,
          JSON.stringify(chartDefault[`canvas-${i}`])
        );
      }
    }
  } catch (error: any) {
    console.error(error.message);
    err.value = error.message;
  }
  isLoading.value = false;
};

const clearInput = () => {
  email.value = "";
  password.value = "";
};
</script>

<template>
  <div class="form-bg h-screen flex">
    <div class="form-container flex flex-col place-items-center m-auto">
      <h1 class="blue text-center mb-title-form">Login</h1>
      <input
        class="input-field mb-field-form"
        v-model="email"
        placeholder="Email"
      />
      <input
        class="input-field mb-field-form"
        type="password"
        v-model="password"
        placeholder="Password"
        @keydown.enter="login"
      />
      <p class="text-center mb-4">
        Belum punya Akun? <a href="/register">Register</a> di sini!
      </p>
      <p v-if="err" class="mb-4 text-rose-500">{{ err }}</p>
      <p v-if="isLoading" class="mb-4">Loading...</p>
      <button id="btn-login" class="mx-auto auth-button" @click="login">
        Login
      </button>
    </div>
  </div>
</template>

<style scoped>
.form-container {
  width: 360px;
  min-height: fit-content;
  padding: 32px;
}
</style>
