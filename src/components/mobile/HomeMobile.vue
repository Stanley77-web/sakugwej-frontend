<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import AccountCard from "@/components/pages/home/card/AccountCard.vue";
import AddAccountCard from "@/components/pages/home/card/AddAccountCard.vue";
import ChartContainer from "../pages/home/container/ChartContainer.vue";

import { useThemeStore } from "@/stores/theme";

const themeClasses = useThemeStore().themeClasses;

import { ref, watch } from "vue";

import type { AccountData, Account } from "@/types.vue";

const props = defineProps<{
  accountData: AccountData;
  fetchData: () => void;
}>();

const emit = defineEmits(["trigger-tambahkan"]);

const accounts = ref([] as Account[]);

watch(props, () => {
  accounts.value = props.accountData;
});

const addRekening = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};
</script>

<template>
  <v-container>
    <div class="flex flex-wrap mt-4 mx-3 px-6">
      <AccountCard
        v-for="(account, idx) in accounts"
        :key="idx"
        v-bind:account="account"
      />
      <AddAccountCard @trigger-tambahkan="addRekening" />
    </div>
    <ChartContainer @trigger-tambahkan="addRekening" />
  </v-container>
</template>

<style scoped>
.v-btn__content {
  width: 140px;
  height: 100% !important;
}
</style>
