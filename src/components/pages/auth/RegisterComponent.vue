<script setup lang="ts">
import { ref, computed } from "vue";
import { api } from "@/Constants.vue";
import { getGoogleUrl } from "@/utils/googleOAuth";

const username = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

const err = ref("");
const isLoading = ref(false);

const from = "/register";

const checkEmail = () => {
  const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/g;
  console.log(email.value);
  return emailRegex.test(email.value) || email.value === "";
};

const isEmailValid = computed(() => {
  return checkEmail();
});

const checkPassword = () => {
  if (password.value !== confirmPassword.value) {
    throw new Error("Password tidak sama");
  }
  if (password.value.length < 8) {
    throw new Error("Password harus lebih dari 8 karakter");
  }
};

const checkEmpty = () => {
  if (
    username.value === "" ||
    email.value === "" ||
    password.value === "" ||
    confirmPassword.value === ""
  ) {
    err.value = "Semua input harus diisi";
    throw new Error("Semua input harus diisi");
  }
};

const login = () => {
  window.location.href = "/login";
};

const register = async () => {
  err.value = "";
  if (!isEmailValid.value) {
    err.value = "Email tidak valid";
    return;
  }
  isLoading.value = true;
  try {
    checkEmpty();
    checkPassword();
    const response = await fetch(`${api}/user/register`, {
      method: "POST",
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username.value,
        email: email.value,
        password: password.value,
        confirmPassword: confirmPassword.value,
      }),
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.userMessage);
    } else {
      clearInput();
      login();
    }
  } catch (error: any) {
    err.value = error.message;
  }
  isLoading.value = false;
};

const clearInput = () => {
  username.value = "";
  email.value = "";
  password.value = "";
  confirmPassword.value = "";
};
</script>

<template>
  <div class="form-bg w-full h-screen flex">
    <div class="form-container flex flex-col place-items-center m-auto">
      <img
        src="src\assets\logo-long.svg"
        class="img-login font-bold text-center text-xl"
        alt="SakuGwej"
      />
      <h1 class="text-center font-weight-black">Mulai Atur</h1>
      <h2 class="text-center font-weight-black mb-title-form">
        Keuangan Anda!
      </h2>
      <input
        class="input-field mb-field-form"
        v-model="username"
        placeholder="Username"
      />
      <input
        class="input-field mb-field-form"
        v-model="email"
        placeholder="Email"
        @change="checkEmail"
      />
      <p class="input-check" v-if="!isEmailValid">Email tidak valid</p>
      <input
        class="input-field mb-field-form"
        v-model="password"
        type="password"
        placeholder="Password"
      />
      <input
        class="input-field mb-field-form"
        v-model="confirmPassword"
        type="password"
        placeholder="Confirm Password"
        @keydown.enter="register"
      />
      <p class="text-center mb-4">
        Sudah punya Akun? <a href="/login">Login</a> di sini!
      </p>
      <p v-if="isLoading" class="mb-4">Loading...</p>
      <p v-if="err" class="mb-4 text-rose-500">{{ err }}</p>
      <button class="mx-auto auth-button" @click="register">Register</button>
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
