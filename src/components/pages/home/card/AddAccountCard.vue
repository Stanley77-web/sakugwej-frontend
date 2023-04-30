<script lang="ts" setup>
import { ref } from "vue";

import { useThemeStore } from "@/stores/theme";

const { themeClasses } = useThemeStore();

const emit = defineEmits(["trigger-tambahkan"]);

const width = ref(window.screen.width);

const onAddClicked = () => {
  console.log("clicked");
  emit("trigger-tambahkan", true);
};
</script>

<template>
  <div
    :class="[themeClasses.borderMain, width <= 1080 ? 'h-16' : 'h-20']"
    class="flex flex-row rounded-md w-fit items-center mx-1 my-2 px-4"
    @click="onAddClicked"
  >
    <img
      :class="[themeClasses.icon, width <= 1080 ? 'w-9 h-9' : 'w-12 h-12']"
      src="/src/assets/icons/add-gotoh.png"
      class="mr-3"
    />
    <p :class="[themeClasses.textDark, width <= 1080 ? 'w-16' : 'w-20']">
      Tambah Rekening
    </p>
  </div>
</template>
