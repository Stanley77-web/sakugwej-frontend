<script setup lang="ts">
import GeneralMobile from "@/components/pages/profile/General/GeneralMobile.vue";
import ExportImport from "@/components/pages/profile/ExportImport.vue";
// import Notification from "@/components/pages/profile/NotificationComponent.vue";
import EditLayoutComponent from "@/components/pages/profile/EditLayoutComponent.vue";
import Theme from "@/components/pages/profile/ThemeComponent.vue";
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
    class="profile-container h-screen flex flex-col gap-8 p-8 grow overflow-y-auto"
    :class="themeClasses.bgTertiary"
  >
    <GeneralMobile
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
