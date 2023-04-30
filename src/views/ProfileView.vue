<script setup lang="ts">
import HeaderMobile from "@/components/common/HeaderMobile.vue";
import NavigationBar from "@/components/navigation/NavigationBar.vue";
import ProfileDesktop from "@/components/desktop/ProfileDesktop.vue";
import ProfileMobile from "@/components/mobile/ProfileMobile.vue";

import { onMounted, ref, nextTick } from "vue";

import { api } from "@/Constants.vue";

import type { ProfileData } from "@/types.vue";

const windowWidth = ref(window.innerWidth);

onMounted(() => {
  nextTick(() => {
    window.addEventListener("resize", () => {
      windowWidth.value = window.innerWidth;
    });
  });
});

const profileData = ref<ProfileData>({
  username: "",
  birthDate: "",
  email: "",
  gender: "",
  phoneNumber: "",
});

const fetchData = async () => {
  const res = await fetch(`${api}/user/profile`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  const data = await res.json();
  profileData.value = data.data;
};

fetchData();
</script>

<template>
  <main>
    <div v-if="windowWidth < 1080">
      <HeaderMobile> Profil </HeaderMobile>
      <ProfileMobile
        v-bind:profile-data="profileData"
        :fetch-data="fetchData"
      />
    </div>
    <div
      v-else
      class="flex flex-row justify-start h-full w-full overflow-hidden"
    >
      <NavigationBar currentPage="profile" />
      <ProfileDesktop
        v-bind:profile-data="profileData"
        :fetchData="fetchData"
      />
    </div>
  </main>
</template>
