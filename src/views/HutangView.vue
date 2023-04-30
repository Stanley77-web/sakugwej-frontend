<script setup lang="ts">
import HeaderMobile from "@/components/common/HeaderMobile.vue";
import NavigationBar from "@/components/navigation/NavigationBar.vue";
import HutangMobile from "@/components/mobile/HutangMobile.vue";
import HutangDesktop from "@/components/desktop/HutangDesktop.vue";
import FormHutangPiutang from "@/components/pages/hutang/form/FormHutangPiutang.vue";
import { api } from "@/Constants.vue";

import { onMounted, nextTick, ref } from "vue";

import type { Debt, DebtData } from "@/types.vue";

const debtData = ref<DebtData>([]);

const page = ref(0);
const until = ref("");
const sort = ref("");
const limit = ref(0);

const windowWidth = ref(window.innerWidth);

const formHutangPiutang = ref<InstanceType<typeof FormHutangPiutang>>();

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

const debtEdit = ref<Debt>({} as Debt);

const activatedDialog = (_dialog: boolean) => {
  formHutangPiutang.value?.activatedDialog(_dialog);
};

const deactivatedDialog = (_insert: boolean) => {
  debtEdit.value = {} as Debt;
  if (_insert) fetchData();
};

const fetchData = async () => {
  try {
    const response = await fetch(
      `${api}/debts?limit=${limit.value}&skip=${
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

    if (debtData.value.length !== 0 && data.data.length === 0) {
      page.value -= 1;
      return;
    }
    debtData.value = data.data;
  } catch (error: any) {
    console.log(error.message);
    if (error.message.endsWith("not found")) debtData.value = [];
  }
};

const editDebt = (debt: Debt) => {
  debtEdit.value = debt;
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
    limit.value = Math.floor((window.screen.height - 200) / 96);
  else limit.value = Math.floor((window.screen.height - 200) / 96) - 2;
};

countData();
fetchData();
</script>

<template>
  <main>
    <FormHutangPiutang
      v-bind:debt="debtEdit"
      ref="formHutangPiutang"
      @close="deactivatedDialog"
    />
    <div v-if="windowWidth < 1080">
      <HeaderMobile> Hutang </HeaderMobile>
      <HutangMobile
        @trigger-tambahkan="activatedDialog"
        @trigger-delete="fetchData"
        @trigger-edit="editDebt"
        @trigger-change-page="changePage"
        @trigger-change-interval="changeInterval"
        @trigger-change-sort="changeSort"
        v-bind:debt-data="debtData"
        :fetch-data="fetchData"
      />
    </div>
    <div
      v-else
      class="flex flex-row justify-start h-full w-full overflow-hidden"
    >
      <NavigationBar currentPage="hutang" />
      <HutangDesktop
        @trigger-tambahkan="activatedDialog"
        @trigger-delete="fetchData"
        @trigger-edit="editDebt"
        @trigger-change-page="changePage"
        @trigger-change-interval="changeInterval"
        @trigger-change-sort="changeSort"
        v-bind:debt-data="debtData"
        :fetch-data="fetchData"
      />
    </div>
  </main>
</template>
