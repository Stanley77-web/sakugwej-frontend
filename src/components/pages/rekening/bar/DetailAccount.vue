<script setup lang="ts">
import { ref, watch } from "vue";
import { parseNominal } from "@/utils/parse";
import { useThemeStore } from "@/stores/theme";

import type { Account } from "@/types.vue";

const props = defineProps<{
  account: Account;
}>();

watch(props, () => {
  if (props.account == null) {
    isHover.value = false;
  } else {
    isHover.value = true;
    account.value = props.account;
    nominal.value = parseNominal(props.account.amount);
  }
});

const { themeClasses } = useThemeStore();

const account = ref({} as Account);
const nominal = ref("");
const isHover = ref(false);
</script>

<template>
  <v-card
    class="rounded-md h-full items-center text-black"
    :class="themeClasses.borderMain"
    width="300"
  >
    <div v-show="!isHover" class="m-4 mt-8 text-center">
      Arahkan kursor atau klik rekening untuk melihat detail
    </div>
    <div v-show="isHover">
      <div class="flex flex-row justify-center align-center mt-4">
        <img :src="account.image" :class="themeClasses.icon" alt="img" />
        <v-card-title class="text-center">{{ account.name }}</v-card-title>
      </div>
      <div
        :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
        class="rounded p-2 m-4"
      >
        <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
          >Deskripsi rekening:</v-card-text
        >
        <v-card-text class="p-0 mt-2">
          {{ account.description || "Tidak ada deskripsi" }}
        </v-card-text>
      </div>
      <div
        :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
        class="rounded p-2 m-4"
      >
        <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
          >Nominal:</v-card-text
        >
        <v-card-text class="p-0 mt-2 overflow-hidden text-ellipsis">
          {{ nominal }}
        </v-card-text>
      </div>
      <div
        :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
        class="rounded p-2 m-4"
      >
        <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
          >Nomor Rekening:</v-card-text
        >
        <v-card-text class="p-0 mt-2">
          {{ account.number || "Tidak dicantumkan" }}
        </v-card-text>
      </div>
    </div>
  </v-card>
</template>

<style scoped></style>
