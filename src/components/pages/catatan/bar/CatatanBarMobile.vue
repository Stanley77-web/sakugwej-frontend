<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref, watch } from "vue";
import { parseNominal, parseToDateString } from "@/utils/parse";
import { deleteCatatan } from "@/utils/backendRepository";

import type { Transaction } from "@/types.vue";

const props = defineProps<{
  transaction: Transaction;
  checkChanged: Boolean;
  fetchData: () => void;
}>();

const emit = defineEmits(["trigger-select", "trigger-delete", "trigger-edit"]);
const show = ref(false);

const { themeClasses } = useThemeStore();

const transaction = ref<Transaction>(props.transaction);

const checkboxed = ref(false);

watch(props, () => {
  transaction.value = props.transaction;
  const selected = document.querySelectorAll(".select:checked");
  const notSelected = document.querySelectorAll(".select:not(:checked)");
  if (selected.length == 0) {
    checkboxed.value = false;
  }
  if (notSelected.length == 0) {
    checkboxed.value = true;
  }
});

// const selectOne = () => {
//   checkboxed.value = !checkboxed.value;
//   emit("trigger-select");
// };

const editClicked = () => {
  emit("trigger-edit", props.transaction);
};

const deleteClicked = async () => {
  deleteCatatan(props.transaction._id as string).then(() => {
    emit("trigger-delete");
  });
};
</script>

<template>
  <div class="d-flex align-center justify-center flex-row">
    <v-card
      class="rounded-md w-fit items-center self-center my-2 px-4"
      v-bind="props"
      width="480"
      :class="themeClasses.borderMain"
    >
      <v-row class="my-[4px] ml-px">
        <img
          class="w-12 h-12 mr-2"
          :src="transaction.category.image"
          :class="themeClasses.icon"
          alt="img"
        />
        <p class="my-auto w-30">
          {{ transaction.type == "credit" ? "Pemasukan" : "Pengeluaran" }}
        </p>
        <v-spacer></v-spacer>
        <p class="my-auto overflow-hidden text-ellipsis">
          {{ parseNominal(transaction.amount as number) }}
        </p>
        <v-btn
          class="my-auto mr-2"
          id="menu-more"
          icon
          variant="flat"
          size="x-small"
          @click="show = !show"
        >
          <img
            :class="themeClasses.icon"
            :src="
              show
                ? '/src/assets/icons/arrow_up.png'
                : '/src/assets/icons/arrow_down.png'
            "
            alt="more"
          />
        </v-btn>
      </v-row>

      <v-expand-transition>
        <div v-show="show">
          <v-divider
            :class="themeClasses.borderMain"
            class="border-opacity-100"
          ></v-divider>

          <!-- <div class="flex flex-row justify-center align-center mt-4">
        <img
          :src="transaction?.category.image"
          :class="themeClasses.icon"
          alt="img"
        />
        <v-card-title class="text-center">{{
          transaction?.type == "credit" ? "Pemasukan" : "Pengeluaran"
        }}</v-card-title>
      </div> -->
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 mx-4 my-2"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Deskripsi:</v-card-text
            >
            <v-card-text class="p-0 mt-2">
              {{ transaction?.description }}
            </v-card-text>
          </div>
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 mx-4 my-2"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Jenis:</v-card-text
            >
            <v-card-text class="p-0 mt-2">
              {{ transaction?.category.name }}
            </v-card-text>
          </div>
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 mx-4 my-2"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Nominal:</v-card-text
            >
            <v-card-text class="p-0 mt-2 overflow-hidden text-ellipsis">
              {{ parseNominal(transaction?.amount as number) }}
            </v-card-text>
          </div>
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 mx-4 my-2"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Tanggal Transaksi:</v-card-text
            >
            <v-card-text class="p-0 mt-2">
              {{ parseToDateString(transaction?.createdAt as Date) }}
            </v-card-text>
          </div>
          <v-card-actions>
            <v-btn
              @click="editClicked"
              class="text-xs"
              :class="themeClasses.bgMain"
              variant="flat"
              >Edit</v-btn
            >
            <v-spacer></v-spacer>
            <v-btn
              @click="deleteClicked"
              class="text-xs"
              :class="themeClasses.bgMain"
              variant="flat"
              >Hapus</v-btn
            >
          </v-card-actions>
        </div>
      </v-expand-transition>
    </v-card>
  </div>
</template>

<style scoped>
.select {
  -moz-appearance: none;
  -webkit-appearance: none;
  -o-appearance: none;
  border-radius: 2px;
}
</style>
