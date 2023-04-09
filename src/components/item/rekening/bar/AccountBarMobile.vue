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

const emit = defineEmits(["trigger-select", "trigger-delete", "trigger-edit"]);

const show = ref(false);

const account = ref(props.account);

const checkboxed = ref(false);

const editClicked = () => {
  emit("trigger-edit", props.account);
};

const deleteClicked = () => {
  deleteRekening(props.account._id).then((res) => {
    console.log(res);
    emit("trigger-delete");
  });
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
</script>

<template>
  <div class="d-flex align-center justify-center flex-row">
    <input
      type="checkbox"
      class="select mr-4 my-3 w-6 h-6"
      :id="account._id"
      name="account"
      :class="checkboxed ? themeClasses.bgMain : themeClasses.borderMain"
      @change="selectOne"
    />
    <v-card
      class="rounded-md w-fit items-center self-center my-2 px-2"
      v-bind="props"
      width="400"
      :class="themeClasses.borderMain"
    >
      <v-row class="my-[15px] ml-1">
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
        <p class="my-auto ml-auto">{{ parseNominal(account.amount) }}</p>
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

          <div class="flex flex-row justify-center align-center mt-4">
            <img :src="account.image" :class="themeClasses.icon" alt="img" />
            <v-card-title class="text-center">{{ account.name }}</v-card-title>
          </div>
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 m-4"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Deskripsi rekening:</v-card-text
            >
            <v-card-text class="p-0 mt-2">
              {{ account.description || "Tidak ada deskripsi" }}
            </v-card-text>
          </div>
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 m-4"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Nominal:</v-card-text
            >
            <v-card-text class="p-0 mt-2">
              {{ parseNominal(account.amount) }}
            </v-card-text>
          </div>
          <div
            :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
            class="rounded p-2 m-4"
          >
            <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
              >Nomor Rekening:</v-card-text
            >
            <v-card-text class="p-0 mt-2">
              {{ account.number || "Tidak dicantumkan" }}
            </v-card-text>
          </div>
          <v-card-actions class="mb-4">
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
