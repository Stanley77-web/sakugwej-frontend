<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref, watch } from "vue";
import { parseNominal } from "@/utils/parse";
import { deleteCatatan } from "@/utils/backendRepository";

import type { Transaction } from "@/types.vue";

const props = defineProps<{
  transaction: Transaction;
  checkChanged: Boolean;
  fetchData: () => void;
}>();

const emit = defineEmits([
  "trigger-select",
  "trigger-hover",
  "trigger-focus",
  "trigger-delete",
  "trigger-edit",
]);
const menu = ["Edit Catatan", "Hapus Catatan"];

const { themeClasses } = useThemeStore();

const transaction = ref<Transaction>(props.transaction);

const checkboxed = ref(false);

const menuClicked = (menu: String) => {
  if (menu == "Edit Catatan") {
    emit("trigger-edit", props.transaction);
  } else if (menu == "Hapus Catatan") {
    deleteCatatan(props.transaction._id as string).then(() => {
      emit("trigger-delete");
    });
  }
};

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

const onHover = () => {
  emit("trigger-hover", props.transaction);
};

const onLeave = () => {
  emit("trigger-hover", null);
};

const onClick = () => {
  emit("trigger-focus", props.transaction);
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
    <v-hover v-slot="{ isHovering, props }">
      <v-card
        @mouseover="onHover()"
        @mouseleave="onLeave()"
        @click="onClick()"
        class="rounded-md w-fit h-20 items-center self-center my-2 px-4"
        v-bind="props"
        width="480"
        height="80"
        :class="[
          isHovering && themeClasses.bgSecondary,
          themeClasses.borderMain,
        ]"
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
          <p class="my-auto ml-16 overflow-hidden text-ellipsis">
            {{ parseNominal(transaction.amount as number) }}
          </p>
          <v-spacer></v-spacer>
          <v-btn
            class="my-auto mr-2"
            :id="'menu-more' + transaction._id"
            icon
            variant="flat"
            size="x-small"
          >
            <img
              :class="themeClasses.icon"
              src="/src/assets/icons/more.png"
              alt="more"
            />
          </v-btn>
          <v-menu :activator="'#menu-more' + transaction._id">
            <v-list>
              <v-list-item v-for="item in menu" :value="item" v-bind:key="item">
                <v-list-item-title @click="menuClicked(item)">{{
                  item
                }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </v-row>
      </v-card>
    </v-hover>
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
