<script setup lang="ts">
import HeaderMobile from "@/components/common/HeaderMobile.vue";
import Catatan from "@/components/mobile/CatatanMobile.vue";
import NavigationBar from "@/components/navigation/NavigationBar.vue";
import CatatanDesktop from "@/components/desktop/CatatanDesktop.vue";
import FormCatatan from "@/components/pages/catatan/form/FormCatatan.vue";
import { api } from "@/Constants.vue";

import { onMounted, nextTick, ref } from "vue";

import type { TransactionData, AccountData, Transaction } from "@/types.vue";

const windowWidth = ref(window.innerWidth);
const formCatatan = ref<InstanceType<typeof FormCatatan>>();
const transactionData = ref<TransactionData>([]);
const transactionEdit = ref<Transaction>({} as Transaction);
const accountData = ref<AccountData>([]);
const page = ref(0);
const until = ref("");
const sort = ref("");
const limit = ref(0);

onMounted(() => {
  nextTick(() => {
    window.addEventListener("resize", () => {
      if (
        (window.innerWidth < 1080 && windowWidth.value >= 1080) ||
        (window.innerWidth >= 1080 && windowWidth.value < 1080)
      ) {
        fetchData();
      }
      windowWidth.value = window.innerWidth;
      if (windowWidth.value > 1152) {
        page.value = 0;
        fetchData();
      }
    });
  });
});

const activatedDialog = (_dialog: boolean) => {
  formCatatan.value?.activatedDialog(_dialog);
};

const deactivatedDialog = (_insert: boolean) => {
  transactionEdit.value = {} as Transaction;
  if (_insert) fetchData();
};

const fetchData = async () => {
  try {
    console.log(limit.value * page.value);
    const response = await fetch(
      `${api}/transactions/auto?limit=${limit.value}&skip=${
        limit.value * page.value
      }&until=${until.value}&sort=${sort.value}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        method: "GET",
      }
    );
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    if (transactionData.value.length !== 0 && data.data.length === 0) {
      page.value -= 1;
      return;
    }

    transactionData.value = data.data;
  } catch (error: any) {
    console.log(error.message);
    if (error.message.endsWith("not found")) transactionData.value = [];
  }
};

const fetchAccount = async () => {
  try {
    const response = await fetch(`${api}/accounts`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      method: "GET",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);

    accountData.value = data.data;
  } catch (error: any) {
    console.log(error.message);
  }
};

const editTransaction = (transaction: Transaction) => {
  transactionEdit.value = transaction;
  activatedDialog(true);
};

const changePage = (_page: number) => {
  if (page.value + _page < 0) return;
  page.value += _page;
  fetchData();
};

const changeInterval = (_until: string) => {
  page.value = 0;
  until.value = _until;
  fetchData();
};

const changeSort = (_sort: string) => {
  page.value = 0;
  sort.value = _sort;
  fetchData();
};

const countData = () => {
  if (windowWidth.value < 1080)
    limit.value = Math.floor(window.screen.height / 96) - 1;
  else limit.value = Math.floor((window.screen.height - 200) / 96) - 2;
};

countData();
fetchData();
fetchAccount();
</script>

<template>
  <main>
    <FormCatatan
      ref="formCatatan"
      @close="deactivatedDialog"
      v-bind:account-data="accountData"
      v-bind:transaction="transactionEdit"
      :fetch-data="fetchAccount"
    />
    <div v-if="windowWidth < 1080">
      <HeaderMobile> Catatan </HeaderMobile>
      <Catatan
        @trigger-tambahkan="activatedDialog"
        @trigger-delete="fetchData"
        @trigger-change-page="changePage"
        @trigger-change-interval="changeInterval"
        @trigger-change-sort="changeSort"
        v-bind:transaction-data="transactionData"
        :fetch-data="fetchData"
        @trigger-edit="editTransaction"
      />
    </div>
    <div
      v-else
      class="flex flex-row justify-start h-full w-full overflow-hidden"
    >
      <NavigationBar currentPage="catatan" />
      <CatatanDesktop
        @trigger-tambahkan="activatedDialog"
        @trigger-edit="editTransaction"
        @trigger-delete="fetchData"
        @trigger-change-page="changePage"
        @trigger-change-interval="changeInterval"
        @trigger-change-sort="changeSort"
        v-bind:transaction-data="transactionData"
        :fetch-data="fetchData"
      />
    </div>
  </main>
</template>

<style scoped></style>
