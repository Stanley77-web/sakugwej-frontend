<script setup lang="ts">
import HeaderMobile from "@/components/common/HeaderMobile.vue";
import NavigationBar from "@/components/navigation/NavigationBar.vue";
import RekeningMobile from "@/components/mobile/RekeningMobile.vue";
import RekeningDesktop from "@/components/desktop/RekeningDesktop.vue";
import FormRekening from "@/components/pages/rekening/form/FormRekening.vue";
import { api } from "@/Constants.vue";

import { onMounted, ref, nextTick } from "vue";
// import { useThemeStore } from "@/stores/theme"

import type { AccountData, Account } from "@/types.vue";

const accountData = ref<AccountData>([]);
const accountEdit = ref<Account>({} as Account);
const page = ref(0);
const sort = ref("");
const limit = ref(0);

const windowWidth = ref(window.innerWidth);

const formRekening = ref<InstanceType<typeof FormRekening>>();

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
      countData();
    });
  });
});

const editAccount = (account: Account) => {
  accountEdit.value = account;
  // console.log(accountEdit.value);
  activatedDialog(true);
};

const activatedDialog = (_dialog: boolean) => {
  console.log(accountEdit.value);
  formRekening.value?.activatedDialog(_dialog);
};

const deactivatedDialog = (_insert: boolean) => {
  accountEdit.value = {} as Account;
  if (_insert) fetchData();
};

const fetchData = async () => {
  try {
    const response = await fetch(
      `${api}/accounts?limit=${limit.value}&sort=${sort.value}&skip=${
        limit.value * page.value
      }`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    if (accountData.value.length !== 0 && data.data.length === 0) {
      page.value -= 1;
      return;
    }

    accountData.value = data.data;
  } catch (error: any) {
    console.log(error.message);
    if (error.message.endsWith("not found")) accountData.value = [];
  }
};

const searchAccount = async (query: string) => {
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

    if (!response.ok) throw new Error(data.message);

    accountData.value = data.data;
  } catch (error: any) {
    console.log(error.message);
    if (error.message.endsWith("not found")) accountData.value = [];
  }
};

const changePage = (_page: number) => {
  if (page.value + _page < 0) return;
  page.value += _page;
  fetchData();
};

const changeSort = async (_sort: string) => {
  sort.value = _sort;
  fetchData();
};

function countData() {
  if (windowWidth.value < 1080)
    limit.value = Math.floor((window.screen.height - 200) / 96);
  else limit.value = Math.floor((window.screen.height - 200) / 96) - 2;
}

countData();
fetchData();
</script>

<template>
  <main>
    <FormRekening
      ref="formRekening"
      @close="deactivatedDialog"
      v-bind:account="accountEdit"
    />
    <div v-if="windowWidth < 1080">
      <HeaderMobile> Rekening </HeaderMobile>
      <RekeningMobile
        v-bind:account-data="accountData"
        :fetch-data="fetchData"
        @trigger-tambahkan="activatedDialog"
        @trigger-change-page="changePage"
        @trigger-search="searchAccount"
        @trigger-change-sort="changeSort"
        @trigger-edit="editAccount"
        @trigger-delete="fetchData"
      />
    </div>
    <div
      v-else
      class="flex flex-row justify-start h-full w-full overflow-hidden"
    >
      <NavigationBar currentPage="rekening" />
      <RekeningDesktop
        v-bind:account-data="accountData"
        :fetch-data="fetchData"
        @trigger-tambahkan="activatedDialog"
        @trigger-change-page="changePage"
        @trigger-search="searchAccount"
        @trigger-change-sort="changeSort"
        @trigger-edit="editAccount"
        @trigger-delete="fetchData"
      />
    </div>
  </main>
</template>

<style scoped></style>
