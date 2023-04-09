<script setup lang="ts">
import HeaderMobile from "../components/item/header/HeaderMobile.vue";
import NavigationBar from "../components/item/navigation/NavigationBar.vue";
import HomeMobile from "../components/item/home/HomeMobile.vue";
import HomeDesktop from "../components/desktop/HomeDesktop.vue";
import { backendUrl } from "@/Constants.vue";

import { onMounted, ref, nextTick } from "vue";
// import { useThemeStore } from "@/stores/theme";

import type { AccountData, Account } from "@/types.vue";

const accountData = ref<AccountData>([]);
const accountEdit = ref<Account>({} as Account);

const windowWidth = ref(window.innerWidth);

const dialog = ref(false);

const api = backendUrl;
// const testlocalapi = "http://localhost:3001/api/v1";

onMounted(() => {
  nextTick(() => {
    window.addEventListener("resize", () => {
      windowWidth.value = window.innerWidth;
    });
  });
});

const editAccount = (account: Account) => {
  accountEdit.value = account;
  activatedDialog(true);
};

const activatedDialog = (_dialog: boolean) => {
  dialog.value = _dialog;
};

// const deactivatedDialog = (_insert: boolean) => {
//   accountEdit.value = {} as Account;
//   if (_insert) fetchData();
//   dialog.value = false;
// };

const fetchData = async () => {
  try {
    const response = await fetch(`${api}/accounts?priority=true`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (response.status !== 200) throw new Error(data.message);

    accountData.value = data.data;
  } catch (error: any) {
    console.log(error.message);
    if (error.message.endsWith("not found")) accountData.value = [];
  }
};

fetchData();

// function countData() {
//   return Math.floor((window.screen.height - 200) / 80) - 3;
// }
</script>

<template>
  <main>
    <div v-if="windowWidth < 1152">
      <HeaderMobile> Home </HeaderMobile>
      <HomeMobile
        v-bind:account-data="accountData"
        :fetch-data="fetchData"
        @trigger-edit="editAccount"
      />
    </div>
    <div v-else class="app-container">
      <NavigationBar currentPage="home" />
      <HomeDesktop
        v-bind:account-data="accountData"
        :fetch-data="fetchData"
        @trigger-edit="editAccount"
      />
    </div>
  </main>
</template>

<style scoped></style>
