<script setup lang="ts">
import GeneralDesktop from "../pages/profile/General/GeneralDesktop.vue";
import ExportImport from "../pages/profile/ExportImport.vue";
// import Notification from "../pages/profile/NotificationComponent.vue";
import EditLayoutComponent from "../pages/profile/EditLayoutComponent.vue";
import Theme from "../pages/profile/ThemeComponent.vue";
import type { ProfileData } from "@/types.vue";

import { useThemeStore } from "@/stores/theme";

const themeClasses = useThemeStore().themeClasses;

const props = defineProps<{
  profileData: ProfileData;
  fetchData: () => void;
}>();
</script>

<template>
  <div
    class="profile-container ml-52 h-screen flex flex-col gap-8 p-8 grow overflow-y-auto"
    :class="themeClasses.bgTertiary"
  >
    <GeneralDesktop
      v-bind:profile-data="props.profileData"
      :fetch-data="props.fetchData"
    />
    <ExportImport />
    <!-- <Notification /> -->
    <Theme />
    <EditLayoutComponent />
  </div>
</template>

<style scoped>
.profile-container {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.profile-container::-webkit-scrollbar {
  display: none;
}
</style>
