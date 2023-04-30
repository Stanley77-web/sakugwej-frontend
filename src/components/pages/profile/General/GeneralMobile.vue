<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import type { ProfileData } from "@/types.vue";
import EditPasswordDialog from "../dialog/EditPasswordDialog.vue";
import EditProfilPictureDialog from "../dialog/EditProfilPictureDialog.vue";
import ProfileMobileDialog from "../dialog/ProfileMobileDialog.vue";

const props = defineProps<{
  profileData: ProfileData;
  fetchData: () => void;
}>();

const { themeClasses } = useThemeStore();
</script>

<template>
  <div class="flex flex-col rounded-3xl h-fit p-4 bg-white">
    <div class="flex flex-col justify-around align-center">
      <div class="flex flex-col items-center">
        <img
          :src="profileData.profilePicture || '/src/assets/icons/user.png'"
          alt="user"
          class="w-24 h-24 m-4 object-cover rounded-full"
        />
        <div class="text-center mb-2">
          <p class="font-bold">{{ props.profileData.username }}</p>
          <p>{{ props.profileData.email }}</p>
        </div>
      </div>
      <div class="flex flex-col items-center gap-2">
        <ProfileMobileDialog
          v-bind:profile-data="props.profileData"
          :fetch-data="props.fetchData"
          class="my-1"
        />
        <EditProfilPictureDialog
          :profile-picture="props.profileData.profilePicture || ''"
          class="my-1"
          :fetch-data="props.fetchData"
        />
        <EditPasswordDialog class="my-1" />
      </div>
    </div>
  </div>
</template>
