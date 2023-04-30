<script setup lang="ts">
import SearchBar from "@/components/common/SearchBar.vue";
import AccountBar from "@/components/pages/rekening/bar/AccountBarMobile.vue";
import { ref, watch } from "vue";

import type { Account, AccountData } from "@/types.vue";

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-change-page",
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
  searchBar.value?.checkSelected();
};

const changePage = (arg: number) => {
  emit("trigger-change-page", arg);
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
  <div class="">
    <SearchBar
      @trigger-tambahkan="addRekening"
      @trigger-change-page="changePage"
      @trigger-search="searchAccount"
      @trigger-change-sort="changeSort"
      @trigger-select-all="checkboxAll"
      @trigger-delete="deleteAccount"
      ref="searchBar"
      :is-desktop-view="false"
    />
    <AccountBar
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
