<script setup lang="ts">
import { ref, watch } from "vue";
import { useThemeStore } from "@/stores/theme";
import {
  parseNominal,
  diffDays,
  parseToDateDetail,
  parseToDueDate,
} from "@/utils/parse";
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

const editClicked = () => {
  emit("trigger-edit", props.debt);
};

const deleteClicked = async () => {
  deleteHutang(props.debt._id).then(() => {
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
      <v-row class="my-[15px] ml-px">
        <img
          class="w-12 h-12 mr-1"
          src="/src/assets/icons/hutang.png"
          :class="themeClasses.icon"
          alt="img"
        />
        <div class="flex flex-col">
          <p class="my-auto">
            {{ debt.type == "credit" ? "Piutang" : "Hutang" }}
          </p>
          <p
            class="my-auto"
            :class="
              diffDays(debt.dueDate) <= 0
                ? debt.type == 'credit'
                  ? 'text-color-its-time'
                  : 'text-color-alert'
                : diffDays(debt.dueDate) == 1
                ? debt.type == 'credit'
                  ? 'text-color-its-time-light'
                  : 'text-color-warning-dark'
                : diffDays(debt.dueDate) <= 3
                ? 'text-color-warning'
                : ''
            "
          >
            {{ parseToDueDate(debt.dueDate) }}
          </p>
        </div>
        <v-spacer></v-spacer>
        <p class="my-auto overflow-hidden text-ellipsis">
          {{ parseNominal(debt.amount) }}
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
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 mx-4 my-2"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Deskripsi:</v-card-text
            >
            <v-card-text class="p-0 mt-2">
              {{ debt.description }}
            </v-card-text>
          </div>
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 mx-4 my-2"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Pelanggan:</v-card-text
            >
            <v-card-text class="p-0 mt-2">
              {{ debt.name }}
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
              {{ parseNominal(debt.amount) }}
            </v-card-text>
          </div>
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 mx-4 my-2"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Tanggal Mulai Hutang:</v-card-text
            >
            <v-card-text class="p-0">
              {{ parseToDateDetail(debt.startDate) }}
            </v-card-text>
            <v-card-text
              class="p-0 font-bold mt-2"
              :class="themeClasses.textDark"
              >Tanggal Deadline Hutang:</v-card-text
            >
            <v-card-text class="p-0">
              {{ parseToDateDetail(debt.dueDate) }}
            </v-card-text>
            <v-card-text
              class="p-0 font-bold mt-2"
              :class="themeClasses.textDark"
              >Sisa Waktu:</v-card-text
            >
            <v-card-text class="p-0">
              {{ parseToDueDate(debt.dueDate) }}
            </v-card-text>
          </div>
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
