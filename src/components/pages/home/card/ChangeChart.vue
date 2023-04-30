<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref, computed } from "vue";

const dialog = ref(false);
const newPassword = ref("");
const confirmNewPassword = ref("");
const items = ["Option 1", "Option 2", "Option 3"];
const isEdited = computed(() => {
  return newPassword.value !== "" || confirmNewPassword.value !== "";
});
console.log(isEdited);
console.log(items);
const error = ref("");

const handleSaveButton = async () => {
  //   if (!isEdited.value) {
  //     dialog.value = false;
  //     return;
  //   }
  //   if (newPassword.value !== confirmNewPassword.value) {
  //     console.log(newPassword.value, confirmNewPassword.value);
  //     error.value = "Password tidak sama";
  //     return;
  //   }
  //   error.value = "";
  //   await fetch(`${api}/user/change-profile`, {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //       Authorization: `Bearer ${localStorage.getItem("token")}`,
  //     },
  //     body: JSON.stringify({
  //       newPassword: newPassword.value,
  //     }),
  //   });
  //   dialog.value = false;
  //   newPassword.value = "";
  //   confirmNewPassword.value = "";
};

const { themeClasses } = useThemeStore();
</script>

<template>
  <v-dialog v-model="dialog" persistent width="512">
    <template v-slot:activator="{ props }">
      <button :class="themeClasses.bgMain" class="button" v-bind="props">
        Edit Password
      </button>
    </template>
    <v-card :class="themeClasses.bgSecondary" class="rounded-lg">
      <v-card-text>
        <h3 class="text-center">Edit Password</h3>
        <div
          class="bg-color-white p-4 rounded-lg flex flex-row align-center justify-between"
        >
          <v-col>
            <p v-if="error" class="text-rose-500">{{ error }}</p>
          </v-col>
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <button
          :class="themeClasses.bgMain"
          class="button mb-4"
          @click="dialog = false"
        >
          Batal
        </button>
        <button
          :class="themeClasses.bgMain"
          class="button mx-4 mb-4"
          @click="handleSaveButton()"
        >
          Simpan
        </button>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
