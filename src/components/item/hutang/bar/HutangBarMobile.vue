<script setup lang="ts">
import { ref, watch } from "vue";
import { useThemeStore } from "@/stores/theme";
import { parseNominal, parseToDueDate } from "@/utils/parse";
import { deleteHutang } from "@/utils/backendRepository";

import type { Debt } from "@/types.vue";

const { themeClasses } = useThemeStore();

const props = defineProps<{
  debt: Debt;
  checkChanged: boolean;
}>();

const emit = defineEmits(["trigger-select", "trigger-delete", "trigger-edit"]);
const show = ref(false);
const checkboxed = ref(false);
const debt = ref(props.debt);

watch(props, () => {
  debt.value = props.debt;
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
  emit("trigger-edit", props.debt);
};

const deleteClicked = () => {
  deleteHutang(props.debt._id).then((res) => {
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
      :id="debt._id"
      name="debts"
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
          src="/src/assets/icons/hutang.png"
          :class="themeClasses.icon"
          alt="img"
        />
        <p class="my-auto w-20">
          {{ debt.type == "credit" ? "Piutang" : "Hutang" }}
        </p>
        <p class="my-auto ml-8 w-20">
          {{ parseToDueDate(debt.dueDate) }}
        </p>
        <p class="my-auto ml-8">{{ parseNominal(debt.amount) }}</p>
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
            src="/src/assets/icons/hutang.png"
            :class="themeClasses.icon"
            alt="img"
          />
          <v-card-title class="text-center">{{
            debt.type == "credit" ? "Piutang" : "Hutang"
          }}</v-card-title>
          <v-card-text class="p-0 mt-2">
            {{ debt.description }}
          </v-card-text>
          <v-card-text class="p-0 mt-2">
            Pelanggan : {{ debt.name }}
          </v-card-text>
          <v-card-text class="p-0 mt-2">
            Nominal : {{ parseNominal(debt.amount) }}
          </v-card-text>
          <v-card-text class="p-0 mt-2">
            Tanggal Mulai Hutang :
            {{ new Date(debt.startDate).toLocaleDateString() }}
          </v-card-text>
          <v-card-text class="p-0 mt-2">
            Tanggal Deadline Hutang :
            {{ new Date(debt.dueDate).toLocaleDateString() }}
          </v-card-text>
          <v-card-text class="p-0 mt-2 mb-8">
            Sisa Waktu :
            {{ parseToDueDate(debt.dueDate) }}
          </v-card-text>
          <v-card-actions>
            <v-btn
              @click="editClicked()"
              class="text-xs"
              :class="themeClasses.bgMain"
              variant="flat"
              >Edit</v-btn
            >
            <v-spacer></v-spacer>
            <v-btn
              @click="deleteClicked()"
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
