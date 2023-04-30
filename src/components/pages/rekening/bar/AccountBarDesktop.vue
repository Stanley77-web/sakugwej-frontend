<script setup lang="ts">
import { ref, watch } from "vue";
import { parseNominal } from "@/utils/parse";
import { useThemeStore } from "@/stores/theme";
import { deleteRekening } from "@/utils/backendRepository";

import type { Account } from "@/types.vue";

const { themeClasses } = useThemeStore();

const props = defineProps<{
  account: Account;
  checkChanged: boolean;
}>();

const menu = ["Edit Rekening", "Hapus Rekening"];

const emit = defineEmits([
  "trigger-select",
  "trigger-hover",
  "trigger-focus",
  "trigger-delete",
  "trigger-edit",
]);

const account = ref(props.account);

const checkboxed = ref(false);

const menuClicked = (menu: String) => {
  if (menu == "Edit Rekening") {
    emit("trigger-edit", props.account);
  } else if (menu == "Hapus Rekening") {
    deleteRekening(props.account._id).then(() => {
      emit("trigger-delete");
    });
  }
};

watch(props, () => {
  account.value = props.account;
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
  emit("trigger-hover", props.account);
};

const onLeave = () => {
  emit("trigger-hover", null);
};

const onClick = () => {
  emit("trigger-focus", props.account);
};
</script>

<template>
  <div class="d-flex align-center justify-center flex-row">
    <input
      type="checkbox"
      class="select mr-4 my-3 w-6 h-6"
      :id="account._id"
      name="accounts"
      :class="checkboxed ? themeClasses.bgMain : themeClasses.borderMain"
      @change="selectOne"
    />
    <v-hover v-slot="{ isHovering, props }">
      <v-card
        @mouseover="onHover()"
        @mouseleave="onLeave()"
        @click="onClick()"
        class="rounded-md w-fit items-center self-center my-2 px-2"
        v-bind="props"
        width="480"
        height="89.6"
        :class="[
          isHovering && themeClasses.bgSecondary,
          themeClasses.borderMain,
        ]"
      >
        <v-row class="mt-[12px] ml-1">
          <img
            class="mr-2 w-12 h-12"
            :src="account.image"
            :class="themeClasses.icon"
            alt="img"
          />
          <v-col class="my-auto">
            <v-card-text class="pa-0"> {{ account.name }} </v-card-text>
            <v-card-text class="pa-0"> {{ account.number }} </v-card-text>
          </v-col>
          <v-spacer></v-spacer>
          <p class="my-auto ml-auto overflow-hidden text-ellipsis">
            {{ parseNominal(account.amount) }}
          </p>
          <v-btn
            class="my-auto mr-2"
            :id="'menu-more' + account._id"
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
          <v-menu :activator="'#menu-more' + account._id">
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
