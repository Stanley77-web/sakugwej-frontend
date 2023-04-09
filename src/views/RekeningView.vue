<script setup lang="ts">
import HeaderMobile from "@/components/item/header/HeaderMobile.vue";
import NavigationBar from "@/components/item/navigation/NavigationBar.vue";
import RekeningMobile from "@/components/item/rekening/RekeningMobile.vue";
import RekeningDesktop from "@/components/desktop/RekeningDesktop.vue";
import FormRekening from "@/components/item/rekening/FormRekening.vue";
import { backendUrl } from "@/Constants.vue";

import { onMounted, ref, nextTick } from "vue";
import { useThemeStore } from "@/stores/theme";

import type { AccountData, Account } from "@/types.vue";

const { themeClasses } = useThemeStore();
const themeClass = themeClasses;

const accountData = ref<AccountData>([]);
const accountEdit = ref<Account>({} as Account);
const sort = ref("");
const limit = ref(0);

const windowWidth = ref(window.innerWidth);

const dialog = ref(false);

const api = backendUrl;
// const testlocalapi = "http://localhost:3001/api/v1";

onMounted(() => {
  nextTick(() => {
    window.addEventListener("resize", () => {
      windowWidth.value = window.innerWidth;
      countData();
      fetchData();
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

const deactivatedDialog = (_insert: boolean) => {
  accountEdit.value = {} as Account;
  if (_insert) fetchData();
  dialog.value = false;
};

const fetchData = async () => {
  try {
    const response = await fetch(
      `${api}/accounts?limit=${limit.value}&sort=${sort.value}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    const data = await response.json();

    if (response.status !== 200) throw new Error(data.message);

    accountData.value = data.data;
  } catch (error: any) {
    console.log(error.message);
    if (error.message.endsWith("not found")) accountData.value = [];
  }
};

const searchAccount = async (query: string) => {
  console.log(query);
  try {
    const response = await fetch(
      `${api}/accounts?search=${query}&limit=${limit.value}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    const data = await response.json();

    if (response.status !== 200) throw new Error(data.message);

    accountData.value = data.data;
  } catch (error: any) {
    console.log(error);
    if (error.message.endsWith("not found")) accountData.value = [];
  }
};

const changeSort = async (_sort: string) => {
  sort.value = _sort;
  fetchData();
};

function countData() {
  limit.value = Math.floor((window.screen.height - 200) / 80) - 3;
}

countData();
fetchData();
</script>

<template>
  <main>
    <v-dialog v-model="dialog" persistent width="512">
      <v-card :class="themeClass.bgSecondary" class="rounded-lg">
        <div class="mb-4">
          <FormRekening
            @close="deactivatedDialog"
            v-bind:account="accountEdit"
          />
        </div>
      </v-card>
    </v-dialog>
    <div v-if="windowWidth < 1152">
      <HeaderMobile> Rekening </HeaderMobile>
      <RekeningMobile
        @trigger-tambahkan="activatedDialog"
        v-bind:account-data="accountData"
        :fetch-data="fetchData"
        @trigger-search="searchAccount"
        @trigger-change-sort="changeSort"
        @trigger-edit="editAccount"
        @trigger-delete="fetchData"
      />
    </div>
    <div v-else class="app-container">
      <NavigationBar currentPage="rekening" />
      <RekeningDesktop
        @trigger-tambahkan="activatedDialog"
        v-bind:account-data="accountData"
        :fetch-data="fetchData"
        @trigger-search="searchAccount"
        @trigger-change-sort="changeSort"
        @trigger-edit="editAccount"
        @trigger-delete="fetchData"
      />
    </div>
  </main>
</template>

<style scoped></style>
