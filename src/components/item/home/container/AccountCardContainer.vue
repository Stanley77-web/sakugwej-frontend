<script setup lang="ts">
import AccountCard from "../card/AccountCard.vue";
import AddAccountCard from "../card/AddAccountCard.vue";
import { ref, watch } from "vue";

import type { Account, AccountData } from "@/types.vue";

const props = defineProps<{
  accountData: AccountData;
  fetchData: () => void;
}>();

const accounts = ref([] as Account[]);

watch(props, () => {
  accounts.value = props.accountData;
});
</script>

<template>
  <div class="flex flex-wrap mt-4 mx-3 px-6">
    <AccountCard
      v-for="(account, idx) in accounts"
      :key="idx"
      v-bind:account="account"
    />
    <AddAccountCard />
  </div>
</template>
