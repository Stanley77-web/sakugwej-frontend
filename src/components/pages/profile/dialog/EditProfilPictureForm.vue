<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";

import { backendUrl } from "@/Constants.vue";

const api = backendUrl;

const dialog = ref(false);
const error = ref("");
const file = ref<Blob | null>(null);
const fileUrl = ref("");
const isLoading = ref(false);

const props = defineProps<{
  profilePicture: string;
  fetchData: () => void;
}>();

const handleUploadButton = async () => {
  isLoading.value = true;
  const formData = new FormData();
  formData.append(
    "file",
    file.value as Blob,
    `profile-picture-${Date.now()}.png`
  );
  error.value = "";
  const res = await fetch(`${api}/user/change-profile-picture`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: formData,
  });
  const data = await res.json();
  console.log(data);
  isLoading.value = false;
  file.value = null;
  dialog.value = false;
  props.fetchData();
};

const onFileChange = (e: any) => {
  file.value = e.target.files[0];
  fileUrl.value = URL.createObjectURL(e.target.files[0]);
};

const { themeClasses } = useThemeStore();
</script>

<template>
  <v-dialog v-model="dialog" persistent width="512">
    <template v-slot:activator="{ props }">
      <button
        class="mb-2 mt-1 button"
        :class="themeClasses.bgMain"
        v-bind="props"
      >
        Edit Foto Profil
      </button>
    </template>
    <v-card :class="themeClasses.bgSecondary" class="rounded-lg">
      <v-card-text>
        <h3 class="text-center">Edit Foto Profil</h3>
        <div
          class="bg-color-white p-4 rounded-lg flex flex-row align-center justify-between"
        >
          <v-col>
            <img
              :src="
                fileUrl || props.profilePicture || '/src/assets/icons/user.png'
              "
              alt="user"
              class="w-24 h-24 m-4 object-cover mx-auto mb-8 rounded-full"
            />
            <input
              type="file"
              class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-stone-200 file:text-stone-700 hover:file:bg-stone-300"
              @change="onFileChange"
            />
          </v-col>
        </div>
        <!-- <small>*indicates required field</small> -->
      </v-card-text>
      <v-card-actions>
        <p v-if="isLoading" :class="themeClasses.textDark" class="ml-8">
          Loading...
        </p>
        <v-spacer></v-spacer>
        <button
          :disabled="isLoading"
          :class="themeClasses.bgMain"
          class="button mb-4"
          @click="dialog = false"
        >
          Batal
        </button>
        <button
          :disabled="isLoading"
          :class="themeClasses.bgMain"
          class="button mx-4 mb-4"
          @click="handleUploadButton()"
        >
          Simpan
        </button>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
