<script setup lang="ts">
import FormHutang from "@/components/pages/hutang/form/FormHutang.vue";
import FormPiutang from "@/components/pages/hutang/form/FormPiutang.vue";

import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";
import type { Debt } from "@/types.vue";

const { themeClasses } = useThemeStore();

const props = defineProps<{
  debt: Debt;
}>();

const isFormHutang = ref(true);
const dialog = ref(false);

const emit = defineEmits(["close"]);

const changePage = (_isFormHutang: boolean) => {
  isFormHutang.value = _isFormHutang;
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
    <v-card class="mb-4 rounded-lg" :class="themeClasses.bgSecondary">
      <div class="mb-4" v-if="isFormHutang">
        <FormHutang
          @close="deactivatedDialog"
          @pilihan-form="changePage"
          v-bind:debt="props.debt"
        />
      </div>
      <div class="mb-4" v-else>
        <FormPiutang
          @close="deactivatedDialog"
          @pilihan-form="changePage"
          v-bind:debt="props.debt"
        />
      </div>
    </v-card>
  </v-dialog>
</template>

<style scoped></style>
