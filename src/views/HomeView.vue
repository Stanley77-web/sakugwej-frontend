<script setup lang="ts">
import HeaderMobile from "@/components/common/HeaderMobile.vue";
import NavigationBar from "@/components/navigation/NavigationBar.vue";
import FormRekening from "@/components/pages/rekening/form/FormRekening.vue";
import HomeMobile from "@/components/mobile/HomeMobile.vue";
import HomeDesktop from "@/components/desktop/HomeDesktop.vue";

import { api } from "@/Constants.vue";

import { onMounted, ref, nextTick } from "vue";
// import { useThemeStore } from "@/stores/theme";

import type { AccountData, Account } from "@/types.vue";

const accountData = ref<AccountData>([]);
const accountEdit = ref<Account>({} as Account);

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
    });
  });
});

const editAccount = (account: Account) => {
  accountEdit.value = account;
  activatedDialog(true);
};

const activatedDialog = (_dialog: boolean) => {
  formRekening.value?.activatedDialog(_dialog);
};

const deactivatedDialog = (_insert: boolean) => {
  accountEdit.value = {} as Account;
  if (_insert) fetchData();
};

const fetchData = async () => {
  try {
    const response = await fetch(`${api}/accounts?priority=true&limit=6`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    accountData.value = data.data;
  } catch (error: any) {
    console.log(error.message);
    if (error.message.endsWith("not found")) accountData.value = [];
  }
};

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
      <HeaderMobile> Home </HeaderMobile>
      <HomeMobile
        v-bind:account-data="accountData"
        :fetch-data="fetchData"
        @trigger-tambahkan="activatedDialog"
        @trigger-edit="editAccount"
      />
    </div>
    <div
      v-else
      clas="flex flex-row justify-start h-full w-full overflow-hidden"
    >
      <NavigationBar currentPage="home" />
      <HomeDesktop
        v-bind:account-data="accountData"
        :fetch-data="fetchData"
        @trigger-tambahkan="activatedDialog"
        @trigger-edit="editAccount"
      />
    </div>
  </main>
</template>

<style scoped></style>
