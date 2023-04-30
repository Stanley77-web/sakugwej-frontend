<script setup lang="ts">
import { ref, watch } from "vue";
import { useThemeStore } from "@/stores/theme";
import { parseNominal, diffDays, parseToDueDate } from "@/utils/parse";
import { deleteHutang } from "@/utils/backendRepository";

import type { Debt } from "@/types.vue";

const { themeClasses } = useThemeStore();

const props = defineProps<{
  debt: Debt;
  checkChanged: boolean;
}>();

const debt = ref<Debt>(props.debt);

const menu = ["Edit Hutang", "Hapus Hutang"];

const emit = defineEmits([
  "trigger-select",
  "trigger-hover",
  "trigger-focus",
  "trigger-delete",
  "trigger-edit",
]);

const checkboxed = ref(false);

const menuClicked = async (menu: String) => {
  if (menu == "Edit Hutang") {
    emit("trigger-edit", props.debt);
  } else if (menu == "Hapus Hutang") {
    deleteHutang(props.debt._id).then(() => {
      console.log("deleted");
      emit("trigger-delete");
    });
  }
};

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

const onHover = () => {
  emit("trigger-hover", props.debt);
};

const onLeave = () => {
  emit("trigger-hover", null);
};

const onClick = () => {
  emit("trigger-focus", props.debt);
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
            src="/src/assets/icons/hutang.png"
            :class="themeClasses.icon"
            alt="img"
          />
          <p class="my-auto w-20">
            {{ debt.type == "credit" ? "Piutang" : "Hutang" }}
          </p>
          <p
            class="my-auto ml-8 w-20 text-center"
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
          <p class="my-auto ml-8 overflow-hidden text-ellipsis">
            {{ parseNominal(debt.amount) }}
          </p>
          <v-spacer></v-spacer>
          <v-btn
            class="my-auto mr-2"
            :id="'menu-more' + debt._id"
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
          <v-menu :activator="'#menu-more' + debt._id">
            <v-list>
              <v-list-item v-for="item in menu" :value="item" v-bind:key="item">
                <v-list-item-title @click="menuClicked(item)"
                  >{{ item }}
                </v-list-item-title>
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
