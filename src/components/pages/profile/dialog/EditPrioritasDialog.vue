<script setup lang="ts">
import PrioritasOption from "../option/OptionList.vue";

import { getRekening, editRekening } from "@/utils/backendRepository";

import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";

import type { Option, AccountData } from "@/types.vue";

const { themeClasses } = useThemeStore();

const optionList = ref<Option[]>([]);
const accountData = ref<AccountData>([]);
const changedAccount = ref<AccountData>([]);

const prioritasDialog = ref(false);
const isLoading = ref(false);

const idPrioritasOption = ref([
  "Prioritas 1",
  "Prioritas 2",
  "Prioritas 3",
  "Prioritas 4",
  "Prioritas 5",
  "Prioritas 6",
]);

const deactivateDialog = () => {
  prioritasDialog.value = false;
};

const fetchAccount = async () => {
  isLoading.value = true;
  const response = await getRekening();
  isLoading.value = false;
  accountData.value = response.data;
  optionList.value = accountData.value.map((account) => {
    return {
      name: account.name,
      value: account._id as string,
    };
  });
};

const updateAccount = async () => {
  isLoading.value = true;
  changedAccount.value.forEach(async (account) => {
    await editRekening(account, account._id as string);
  });
  isLoading.value = false;
  deactivateDialog();
};

function handleSelectButton(idx: number, event: any) {
  for (let i = 1; i <= 7 - idx; i++) {
    const prioAccount = accountData.value.find(
      (account) => account.priority == 7 - i
    ) as AccountData[0];

    console.log(prioAccount);
    if (prioAccount) {
      console.log("masuk sini");
      const newPrioAccount = { ...prioAccount };
      newPrioAccount.priority = 7 - (i + 1);

      changedAccount.value.push(newPrioAccount);
    }
  }

  const account = accountData.value.find(
    (account) => account._id == event.target.value
  ) as AccountData[0];

  const newAccount = { ...account };

  newAccount.priority = 7 - idx;

  changedAccount.value.push(newAccount);

  //   let indexSelected = optionList.value.findIndex(
  //     (option) => option.value == event.target.value
  //   );

  //   optionList.value.splice(indexSelected, 1);
}

fetchAccount();
</script>

<template>
  <v-dialog v-model="prioritasDialog" persistent width="512">
    <template v-slot:activator="{ props }">
      <button :class="themeClasses.bgMain" class="button mt-2" v-bind="props">
        Ubah Prioritas
      </button>
    </template>
    <v-card :class="themeClasses.bgSecondary" class="rounded-lg">
      <v-card-text>
        <h3 class="text-center">Ubah Prioritas</h3>
        <v-col class="space-y-2">
          <PrioritasOption
            v-for="(id, i) in idPrioritasOption"
            :key="i"
            :title="`Pilih rekening..`"
            :id="id"
            :optionList="optionList"
            @trigger-select-option="handleSelectButton"
          />
        </v-col>
      </v-card-text>
      <v-card-actions class="pl-10">
        <button
          :class="themeClasses.bgMain"
          class="button mb-4"
          @click="deactivateDialog"
          :disabled="isLoading"
        >
          Batal
        </button>
        <button
          :class="themeClasses.bgMain"
          class="button mb-4"
          @click="updateAccount"
          :disabled="isLoading"
          :style="{ marginLeft: '10px' }"
        >
          Terima
        </button>
        <p class="pl-4" v-if="isLoading">Loading...</p>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
