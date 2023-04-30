<script setup lang="ts">
import FormPemasukan from "@/components/pages/catatan/form/FormPemasukan.vue";
import FormPengeluaran from "@/components/pages/catatan/form/FormPengeluaran.vue";
import { useThemeStore } from "@/stores/theme";

import { ref } from "vue";

import type { AccountData, Transaction } from "@/types.vue";

const { themeClasses } = useThemeStore();

const props = defineProps<{
  transaction: Transaction;
  accountData: AccountData;
  fetchData: () => void;
}>();

const isFormPemasukan = ref(true);
const dialog = ref(false);

const emit = defineEmits(["close"]);

const changePage = (_isFormPemasukan: boolean) => {
  isFormPemasukan.value = _isFormPemasukan;
};

const deactivatedDialog = (args: boolean) => {
  dialog.value = false;
  emit("close", args);
};

const activatedDialog = (_dialog: boolean) => {
  dialog.value = _dialog;
};

defineExpose({
  activatedDialog,
});
</script>

<template>
  <v-dialog v-model="dialog" persistent width="512">
    <v-card :class="themeClasses.bgSecondary" class="rounded-lg">
      <div class="mb-4" v-if="isFormPemasukan">
        <FormPemasukan
          @close="deactivatedDialog"
          @pilihan-form="changePage"
          v-bind:account-data="accountData"
          :fetch-data="props.fetchData"
          v-bind:transaction="props.transaction"
        />
      </div>
      <div class="mb-4" v-else>
        <FormPengeluaran
          @close="deactivatedDialog"
          @pilihan-form="changePage"
          v-bind:account-data="accountData"
          :fetch-data="props.fetchData"
          v-bind:transaction="props.transaction"
        />
      </div>
    </v-card>
  </v-dialog>
</template>
<style scoped></style>
