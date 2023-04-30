<script setup lang="ts">
import AccountCard from "@/components/pages/home/card/AccountCard.vue";
import AddAccountCard from "@/components/pages/home/card/AddAccountCard.vue";
import ChartContainer from "../pages/home/container/ChartContainer.vue";
import { useThemeStore } from "@/stores/theme";

const themeClasses = useThemeStore().themeClasses;
import { ref, watch } from "vue";

import type { AccountData, Account } from "@/types.vue";

const props = defineProps<{
  accountData: AccountData;
  fetchData: () => void;
}>();

const emit = defineEmits(["trigger-edit", "trigger-tambahkan"]);

const accounts = ref([] as Account[]);

watch(props, () => {
  accounts.value = props.accountData;
});

// const editAccount = (arg: Account) => {
//   emit("trigger-edit", arg);
// };

const addRekening = (arg: boolean) => {
  console.log(arg);
  emit("trigger-tambahkan", arg);
};
</script>

<template>
  <div class="ml-52 w-full d-flex flex-col">
    <h2 class="mx-8 my-4 font-bold">Home</h2>
    <!-- <img
      :class="themeClasses.icon"
      src="/src/assets/icons/add-ring.png"
      alt="add"
    /> -->
    <div class="flex flex-wrap mt-4 mx-3 px-6">
      <AccountCard
        v-for="(account, idx) in accounts"
        :key="idx"
        v-bind:account="account"
      />
      <AddAccountCard @trigger-tambahkan="addRekening" />
    </div>
    <ChartContainer @trigger-tambahkan="addRekening" />
  </div>
</template>

<style scoped></style>
