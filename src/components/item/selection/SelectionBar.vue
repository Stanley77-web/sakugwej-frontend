<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";
import { parseIntervalDate } from "@/utils/parse";
import { backendUrl } from "@/Constants.vue";

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-delete",
  "trigger-change-page",
  "trigger-change-interval",
  "trigger-change-sort",
  "trigger-select-all",
]);

let intervals: string[];
let sort: string[];

const props = defineProps({
  type: String,
});

const type = ref("");

type.value = props.type as string;

if (type.value === "transactions") {
  intervals = [
    "30 Hari Teakhir",
    "21 Hari Teakhir",
    "14 Hari Teakhir",
    " 1 Hari Teakhir",
  ];
  sort = [
    "Tanggal Terbaru",
    "Tanggal Terlama",
    "A-Z",
    "Z-A",
    "Saldo Terendah",
    "Saldo Tetinggi",
  ];
} else if (type.value === "debts") {
  intervals = [
    "30 Hari Mendatang",
    "21 Hari Mendatang",
    "14 Hari Mendatang",
    "1 Hari Mendatang",
    "Terlewat",
  ];
  sort = [
    "Jatuh Tempo Terdekat",
    "Jatuh Tempo Terjauh",
    "A-Z",
    "Z-A",
    "saldo Terendah",
    "Saldo Tetinggi",
  ];
}

const onAddClicked = () => {
  emit("trigger-tambahkan", true);
};

const { themeClasses } = useThemeStore();

const isCheck = ref(false);
const checkboxAll = ref(false);

// const testlocalapi = "http://localhost:3001/api/v1";

const api = backendUrl;
const selectClicked = ref(false);

const next = () => {
  emit("trigger-change-page", 1);
};

const back = () => {
  emit("trigger-change-page", -1);
};

const changeInterval = (e: string) => {
  let interval = parseInt(e);
  if (e !== undefined && e.endsWith("Mendatang")) {
    interval = -interval;
  }

  const date = parseIntervalDate(interval);

  emit("trigger-change-interval", date);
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

  if (type.value === "transactions") {
    if (e === "Tanggal Terbaru") {
      sortType = "createdAt_desc";
    } else if (e === "Tanggal Terlama") {
      sortType = "createdAt_asc";
    }
  } else if (type.value === "debts") {
    if (e === "Jatuh Tempo Terdekat") {
      sortType = "dueDate_asc";
    } else if (e === "Jatuh Tempo Terjauh") {
      sortType = "dueDate_desc";
    }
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
      const response = await fetch(`${api}/${type.value}`, {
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
  <v-container class="h-fit w-[36.5rem]">
    <v-select
      :items="intervals"
      label="Waktu"
      variant="outlined"
      class="mx-2"
      hide-details
      @update:menu="selectClicked = !selectClicked"
      :class="themeClasses.textDark"
      return-object
      @update:model-value="changeInterval"
    >
      <template v-slot:prepend>
        <v-row>
          <v-btn icon class="mr-8" variant="flat" @click="onAddClicked">
            <img
              :class="themeClasses.icon"
              src="/src/assets/icons/add-ring.png"
              alt="add"
            />
          </v-btn>
          <v-btn icon variant="flat" @click="back">
            <img
              :class="themeClasses.icon"
              src="/src/assets/icons/arrow-left.png"
            /> </v-btn
        ></v-row>
      </template>
      <template v-slot:append-inner>
        <img
          :class="themeClasses.icon"
          :src="
            selectClicked
              ? '/src/assets/icons/arrow_up.png'
              : '/src/assets/icons/arrow_down.png'
          "
        />
      </template>
      <template v-slot:append>
        <v-row>
          <v-btn icon variant="flat" @click="next">
            <img
              :class="themeClasses.icon"
              src="/src/assets/icons/arrow-right.png"
            />
          </v-btn>
          <v-btn id="sort-menu" class="ml-8" icon variant="flat">
            <img
              :class="themeClasses.icon"
              src="/src/assets/icons/sort-gotoh.png"
              alt="sort"
            /> </v-btn
          ><v-menu activator="#sort-menu">
            <v-list>
              <v-list-item v-for="item in sort" :value="item" :key="item">
                <v-list-item-title @click="changeSort(item)">
                  {{ item }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu></v-row
        >
      </template>
    </v-select>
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
      <v-btn v-if="isCheck" icon variant="flat" @click="deleteSelected">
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
.interval {
  height: fit-content;
}
.select-all {
  -moz-appearance: none;
  -webkit-appearance: none;
  -o-appearance: none;
  border-radius: 2px;
}
</style>
