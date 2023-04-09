<script setup lang="ts">
import SearchBar from "../../search/SearchBar.vue";
import AccountBarDesktop from "../bar/AccountBarDesktop.vue";
import DetailAccount from "../bar/DetailAccount.vue";
import { ref, watch } from "vue";

import type { Account, AccountData } from "@/types.vue";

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

const accounts = ref([] as Account[]);
const checkChanged = ref(false);
const searchBar = ref<InstanceType<typeof SearchBar>>();

watch(props, () => {
  accounts.value = props.accountData;
});

const accountDetail = ref({} as Account);

const hoverAccount = (arg: Account) => {
  accountDetail.value = arg;
};

const selectAccount = () => {
  console.log("selectAccount");
  searchBar.value?.checkSelected();
};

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

const checkboxAll = () => {
  checkChanged.value = !checkChanged.value;
};
</script>

<template>
  <div class="flex ml-8 flex-row mb-6 h-full">
    <div class="mt-2 flex-none">
      <DetailAccount v-bind:account="accountDetail" />
    </div>
    <div class="d-flex flex-column mb-6 grow mr-16">
      <SearchBar
        @trigger-tambahkan="addRekening"
        @trigger-search="searchAccount"
        @trigger-change-sort="changeSort"
        @trigger-select-all="checkboxAll"
        @trigger-delete="deleteAccount"
        ref="searchBar"
      />
      <AccountBarDesktop
        v-for="(account, idx) in accounts"
        v-bind:account="account"
        v-bind:key="idx"
        v-bind:check-changed="checkChanged"
        @trigger-edit="editAccount"
        @trigger-hover="hoverAccount"
        @trigger-select="selectAccount"
        @trigger-delete="deleteAccount"
      />
    </div>
  </div>
</template>
