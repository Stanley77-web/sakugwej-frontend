<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";

const { themeClasses } = useThemeStore();

const props = defineProps(["account"]);
</script>

<template>
  <div
    class="flex flex-row rounded-md w-fit h-20 items-center mx-1 my-2 px-4"
    :class="themeClasses.bgMain"
  >
    <img src="/src/assets/icons/cash.png" class="w-12 h-9 mr-3" />
    <div class="h-fit">
      <p class="text-color-tertiary-gray w-20">{{ props.account.name }}</p>
      <p class="text-color-tertiary-gray w-20">{{ props.account.amount }}</p>
    </div>
  </div>
</template>
