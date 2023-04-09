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

const selectOne = () => {
  checkboxed.value = !checkboxed.value;
  emit("trigger-select");
};

const editClicked = () => {
  emit("trigger-edit", props.transaction);
};

const deleteClicked = () => {
  deleteCatatan(props.transaction._id).then((res) => {
    console.log(res);
    emit("trigger-delete");
  });
};
</script>

<template>
  <div class="d-flex align-center justify-center flex-row">
    <input
      type="checkbox"
      class="select mr-8 my-3 w-6 h-6"
      :id="transaction._id"
      name="transactions"
      :class="checkboxed ? themeClasses.bgMain : themeClasses.borderMain"
      @change="selectOne"
    />
    <v-card
      class="rounded-md w-fit items-center self-center my-2 px-4"
      v-bind="props"
      width="480"
      :class="themeClasses.borderMain"
    >
      <v-row class="my-[15px] ml-px">
        <img
          class="w-12 h-12 mr-4"
          :src="transaction.category.image"
          :class="themeClasses.icon"
          alt="img"
        />
        <p class="my-auto w-30 ml-4">
          {{ transaction.type == "credit" ? "Pemasukan" : "Pengeluaran" }}
        </p>
        <p class="my-auto ml-16">
          {{ parseNominal(transaction.amount) }}
        </p>
        <v-spacer></v-spacer>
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

          <img
            class="mr-auto mt-1 w-12 h-12"
            :src="transaction.category.image"
            :class="themeClasses.icon"
            alt="img"
          />
          <v-card-title class="text-center">{{
            transaction.type == "credit" ? "Pemasukan" : "Pengeluaran"
          }}</v-card-title>
          <v-card-text class="p-0 mt-2">
            {{ transaction.description }}
          </v-card-text>
          <v-card-text class="p-0 mt-2">
            Jenis : {{ transaction.category.name }}
          </v-card-text>
          <v-card-text class="p-0 mt-2">
            Nominal : {{ parseNominal(transaction.amount) }}
          </v-card-text>
          <v-card-text class="p-0 mt-2 mb-8">
            Tanggal Transaksi :
            {{ parseToDateString(transaction?.createdAt) }}
          </v-card-text>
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
