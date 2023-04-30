<script setup lang="ts">
import SearchBar from "@/components/common/SearchBar.vue";
import AccountBar from "@/components/pages/rekening/bar/AccountBarDesktop.vue";
import DetailAccount from "@/components/pages/rekening/bar/DetailAccount.vue";
import { ref, watch } from "vue";

import type { Account, AccountData } from "@/types.vue";

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-change-page",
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
const focus = ref(false);
const searchBar = ref<InstanceType<typeof SearchBar>>();

watch(props, () => {
  accounts.value = props.accountData;
});

const accountDetail = ref({} as Account);

const hoverAccount = (arg: Account) => {
  if (focus.value) {
    if (!arg) {
      setTimeout(() => {
        focus.value = false;
        accountDetail.value = null as unknown as Account;
      }, 5000);
    }
    return;
  }
  accountDetail.value = arg;
};

const focusAccount = (arg: Account) => {
  focus.value = true;
  accountDetail.value = arg;
};

const selectAccount = () => {
  searchBar.value?.checkSelected();
};

const changePage = (arg: number) => {
  emit("trigger-change-page", arg);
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
  <div class="ml-52 w-full d-flex flex-col">
    <h2 class="mx-8 my-4 font-bold">Rekening</h2>
    <div class="flex flex-row my-4 h-full">
      <DetailAccount class="mx-8" v-bind:account="accountDetail" />
      <div class="flex flex-column grow">
        <SearchBar
          @trigger-tambahkan="addRekening"
          @trigger-change-page="changePage"
          @trigger-search="searchAccount"
          @trigger-change-sort="changeSort"
          @trigger-select-all="checkboxAll"
          @trigger-delete="deleteAccount"
          ref="searchBar"
          :is-desktop-view="true"
        />
        <AccountBar
          v-for="(account, idx) in accounts"
          v-bind:account="account"
          v-bind:key="idx"
          v-bind:check-changed="checkChanged"
          @trigger-edit="editAccount"
          @trigger-hover="hoverAccount"
          @trigger-focus="focusAccount"
          @trigger-select="selectAccount"
          @trigger-delete="deleteAccount"
        />
      </div>
    </div>
  </div>
</template>
