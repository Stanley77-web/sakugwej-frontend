<script setup lang="ts">
import SearchBar from "@/components/item/search/SearchBar.vue";
import AccountBarMobile from "@/components/item/rekening/bar/AccountBarMobile.vue";
import { ref, watch } from "vue";

import type { Account, AccountData } from "@/types.vue";

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-change-sort",
  "trigger-search",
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

const selectAccount = () => {
  console.log("selectAccount");
  searchBar.value?.checkSelected();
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

const addRekening = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};

const checkboxAll = () => {
  checkChanged.value = !checkChanged.value;
};
</script>

<template>
  <div class="d-flex flex-column my-12 mx-4">
    <SearchBar
      @trigger-tambahkan="addRekening"
      @trigger-search="searchAccount"
      @trigger-change-sort="changeSort"
      @trigger-select-all="checkboxAll"
      @trigger-delete="deleteAccount"
      ref="searchBar"
    />
    <AccountBarMobile
      v-for="(account, idx) in accounts"
      v-bind:account="account"
      v-bind:key="idx"
      v-bind:index="idx"
      v-bind:check-changed="checkChanged"
      @trigger-select="selectAccount"
      @trigger-delete="deleteAccount"
      @trigger-edit="editAccount"
    />
  </div>
</template>
