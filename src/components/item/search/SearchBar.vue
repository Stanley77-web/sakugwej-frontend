<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";
import { backendUrl } from "@/Constants.vue";

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-delete",
  "trigger-search",
  "trigger-change-sort",
  "trigger-select-all",
]);

const onAddClicked = () => {
  emit("trigger-tambahkan", true);
};
const { themeClasses } = useThemeStore();

const isCheck = ref(false);
const checkboxAll = ref(false);
const searchInput = ref("");

const sort = ["A-Z", "Z-A", "Saldo Terendah", "Saldo Tetinggi"];

// const testlocalapi = "http://localhost:3001/api/v1";

const api = backendUrl;

const searchAccount = (e: string | KeyboardEvent) => {
  if (e instanceof KeyboardEvent) {
    if (e.key === "Enter") {
      emit("trigger-search", searchInput.value);
      return;
    }
  }
  searchInput.value = e as string;
};

const changeSort = (e: string) => {
  let sortType;
  sort[sort.findIndex((el) => el === e)] = sort[0];
  sort[0] = e;

  if (e === "A-Z") {
    sortType = "name_asc";
  } else if (e === "Z-A") {
    sortType = "name_desc";
  } else if (e === "Saldo Terendah") {
    sortType = "amount_asc";
  } else if (e === "Saldo Tetinggi") {
    sortType = "amount_desc";
  }

  emit("trigger-change-sort", sortType);
};

const selectAll = () => {
  checkboxAll.value = !checkboxAll.value;
  isCheck.value = checkboxAll.value;
  document.querySelectorAll(".select").forEach((el) => {
    (el as HTMLInputElement).checked = checkboxAll.value;
  });
  emit("trigger-select-all");
};

const checkSelected = () => {
  const selected = document.querySelectorAll(".select:checked");
  const notSelected = document.querySelectorAll(".select:not(:checked)");
  if (selected.length > 0) {
    isCheck.value = true;
  } else {
    isCheck.value = false;
  }
  if (notSelected.length === 0) {
    checkboxAll.value = true;
  } else {
    checkboxAll.value = false;
  }
};

const deleteSelected = async () => {
  const selected = document.querySelectorAll(".select:checked");
  if (checkboxAll.value) {
    try {
      const response = await fetch(`${api}/accounts`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        method: "DELETE",
      });
      if (response.status !== 200) throw new Error("Gagal menghapus data");

      const data = await response.json();
      console.log(data);
    } catch (err: any) {
      console.log(err.message);
    }
    return;
  }

  selected.forEach(async (el) => {
    (el as HTMLInputElement).checked = false;
    try {
      const id = (el as HTMLInputElement).id;
      const name = (el as HTMLInputElement).name;

      const response = await fetch(`${api}/${name}/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        method: "DELETE",
      });
      if (response.status !== 200) throw new Error("Gagal menghapus data");

      const data = await response.json();

      console.log(data);
    } catch (err: any) {
      console.log(err.message);
    }
  });
};

defineExpose({
  checkSelected,
});
</script>

<template>
  <v-container class="h-fit w-[43.5rem]">
    <v-row class="justify-center items-center">
      <v-text-field
        :class="themeClasses.textDark"
        class="mx-16"
        variant="outlined"
        label="Search"
        hide-details
        @update:model-value="searchAccount"
        @keydown.enter="searchAccount"
      >
        <template v-slot:prepend>
          <v-btn class="mt-n3" icon variant="flat" @click="onAddClicked">
            <img
              :class="themeClasses.icon"
              src="/src/assets/icons/add-ring.png"
              alt="add"
            />
          </v-btn>
        </template>
        <template v-slot:append>
          <v-btn class="mt-n3" id="sort-menu" icon variant="flat">
            <img
              :class="themeClasses.icon"
              src="/src/assets/icons/sort-gotoh.png"
              alt="sort"
            />
          </v-btn>
        </template>
        <v-menu activator="#sort-menu">
          <v-list>
            <v-list-item v-for="item in sort" :value="item" v-bind:key="item">
              <v-list-item-title @click="changeSort(item)">{{
                item
              }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </v-text-field>
    </v-row>
  </v-container>
  <v-container class="h-fit w-[34rem] mb-3 mt-[-2rem]">
    <v-row class="max-h-0 mb-8 mt-8">
      <input
        type="checkbox"
        :class="checkboxAll ? themeClasses.bgMain : themeClasses.borderMain"
        class="select-all mt-3 mr-4 w-6 h-6"
        v-model="checkboxAll"
        @click="selectAll"
      /><label class="mt-3">Pilih Semua</label>
      <v-spacer></v-spacer>
      <v-btn
        class="mr-14"
        v-if="isCheck"
        icon
        variant="flat"
        @click="deleteSelected"
      >
        <img
          :class="themeClasses.icon"
          src="/src/assets/icons/delete.png"
          alt="trash"
        />
      </v-btn>
    </v-row>
  </v-container>
</template>

<style scoped>
.select-all {
  -moz-appearance: none;
  -webkit-appearance: none;
  -o-appearance: none;
  border-radius: 2px;
}
</style>
