<script setup lang="ts">
import { ref } from "vue";

import { parseNominal } from "@/utils/parse";

import { useThemeStore } from "@/stores/theme";

const { themeClasses } = useThemeStore();

const props = defineProps(["account"]);

const width = ref(window.screen.width);
</script>

<template>
  <div
    class="flex flex-row rounded-md w-fit items-center mx-1 my-2 px-4"
    :class="[themeClasses.bgMain, width <= 1080 ? 'h-16' : 'h-20']"
  >
    <img
      :src="props.account.image"
      class="mr-3 icon-white"
      :class="width <= 1080 ? 'w-9 h-9' : 'w-12 h-12'"
    />
    <div class="h-fit">
      <p
        class="text-color-tertiary-gray"
        :class="width <= 1080 ? 'w-16' : 'w-20'"
      >
        {{ props.account.name }}
      </p>
      <p
        class="text-color-tertiary-gray overflow-hidden text-ellipsis"
        :class="width < 1080 ? 'w-16' : 'w-20'"
      >
        {{ parseNominal(props.account.amount) }}
      </p>
    </div>
  </div>
</template>
