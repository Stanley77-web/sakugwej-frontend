<script setup lang="ts">
import AccountBarContainer from "../item/rekening/container/AccountBarContainer.vue";

import type { AccountData, Account } from "@/types.vue";

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-search",
  "trigger-change-sort",
  "trigger-delete",
  "trigger-edit",
]);

const props = defineProps<{
  accountData: AccountData;
  fetchData: () => void;
}>();

const addRekening = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};

const searchAccount = (arg: string) => {
  emit("trigger-search", arg);
};

const changeSort = (arg: string) => {
  emit("trigger-change-sort", arg);
};

const deleteAccount = () => {
  emit("trigger-delete");
};

const editAccount = (arg: Account) => {
  emit("trigger-edit", arg);
};
</script>

<template>
  <div class="w-full h-screen flex flex-col">
    <h3 class="ml-24 mt-6 text-xl font-bold">Rekening</h3>
    <AccountBarContainer
      @trigger-tambahkan="addRekening"
      @trigger-search="searchAccount"
      @trigger-change-sort="changeSort"
      @trigger-delete="deleteAccount"
      @trigger-edit="editAccount"
      v-bind:account-data="props.accountData"
      :fetch-data="props.fetchData"
    />
  </div>
</template>

<style scoped></style>
