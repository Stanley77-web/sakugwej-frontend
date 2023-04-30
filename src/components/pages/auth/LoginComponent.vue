<script setup lang="ts">
import { api, chartDefault } from "@/Constants.vue";
import { ref } from "vue";
import { getGoogleUrl } from "@/utils/googleOAuth";

const email = ref("");
const password = ref("");

const err = ref("");
const isLoading = ref(false);

const from = "/login";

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
    if (!response.ok) {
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
        if (localStorage.getItem(`chart-${i}`)) continue;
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
      <img
        src="src\assets\logo-long.svg"
        class="img-login font-bold text-center text-xl"
        alt="SakuGwej"
      />
      <h1 class="text-center font-weight-black mb-title-form">Login</h1>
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
      <v-divider :thickness="3" color="rgba(0, 0, 0, 0.75)"></v-divider>
      <v-divider :thickness="3" color="rgba(0, 0, 0, 0.75)"></v-divider>
      <a :href="getGoogleUrl(from)" id="btn-google">
        <button id="btn-google" class="mx-auto auth-button">
          <img
            class="button-logo"
            src="src\assets\Google__G__Logo.svg"
            alt="Google Logo"
          /><span>Google</span>
        </button>
      </a>
    </div>
  </div>
</template>

<style scoped>
.form-container {
  width: 360px;
  min-height: fit-content;
  padding: 32px;
  color: rgba(0, 0, 0, 0.75);
}

.img-login {
  width: 40%;
  height: 100%;
  filter: invert(12%) sepia(0%) saturate(1%) hue-rotate(222deg) brightness(94%)
    contrast(88%);
  margin-bottom: 16px;
}

#btn-google {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
}
.button-logo {
  width: 20px;
  height: 20px;
  margin-right: 8px;
}
</style>
