<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { ref, watch } from "vue";
import AccountCard from "@/components/item/home/card/AccountCard.vue";
import AddAccountCard from "@/components/item/home/card/AddAccountCard.vue";
import type { AccountData, Account } from "@/types.vue";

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
  <v-container>
    <div class="flex flex-wrap mt-4 mx-3 px-6">
      <AccountCard
        v-for="(account, idx) in accounts"
        :key="idx"
        v-bind:account="account"
      />
      <AddAccountCard />
    </div>
  </v-container>
</template>

<style scoped>
.v-btn__content {
  width: 140px;
  height: 100% !important;
}
</style>
