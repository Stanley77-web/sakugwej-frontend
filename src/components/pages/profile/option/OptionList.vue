<script setup lang="ts">
import { ref } from "vue";

import type { Option } from "@/types.vue";
import { watch } from "vue";
import { useThemeStore } from "@/stores/theme";

const emit = defineEmits(["trigger-select-option"]);

const props = defineProps<{
  title: string;
  id: string;
  optionList: Option[];
}>();

const title = ref(props.title);
const id = ref(props.id);
const optionList = ref(props.optionList);

watch(props, () => {
  optionList.value = props.optionList;
});

const handleSelectButton = (event: Event) => {
  emit("trigger-select-option", parseInt(id.value.split(" ")[1]), event);
};
const { themeClasses } = useThemeStore();
</script>

<template>
  <div
    class="bg-color-white p-4 rounded-lg flex flex-col align-center justify-between"
  >
    <div>
      <p class="w-fit">
        <b>{{ id }}</b>
      </p>
    </div>
    <select
      :id="id"
      class="w-full p-1 rounded-lg"
      @change="handleSelectButton"
      :class="themeClasses.borderMain"
    >
      <option class="text-elipsis w-full" value="none" selected>
        {{ title }}
      </option>
      <option
        class="text-elipsis w-full"
        v-for="(option, i) in optionList"
        :value="option.value"
        :key="i"
      >
        {{ option.name }}
      </option>
    </select>
  </div>
</template>
