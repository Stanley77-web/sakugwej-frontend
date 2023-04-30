<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";
import { api } from "@/Constants.vue";

import type { AccountData, Transaction } from "@/types.vue";
import { addCatatan, editCatatan } from "@/utils/backendRepository";
import { parseToDateString } from "@/utils/parse";

const { themeClasses } = useThemeStore();
const themeClass = themeClasses;
const error = ref("");

const props = defineProps<{
  transaction: Transaction;
  accountData: AccountData;
  fetchData: () => void;
}>();

const isTambahkan = ref(true);

const emit = defineEmits(["close", "pilihan-form"]);
const pilihPemasukan = () => {
  emit("pilihan-form", true);
};

const jumlahPengeluaran = ref("");
const jenisPengeluaran = ref({
  name: "Makanan",
  image: "/src/assets/icons/lunch_dining.png",
});
const listJenisPengeluaran = ref([
  {
    name: "Makanan",
    image: "/src/assets/icons/lunch_dining.png",
  },
  {
    name: "Minuman",
    image: "/src/assets/icons/local_cafe.png",
  },
  {
    name: "Transportasi",
    image: "/src/assets/icons/directions_subway.png",
  },
  {
    name: "Pendidikan",
    image: "/src/assets/icons/school.png",
  },
  {
    name: "Internet",
    image: "/src/assets/icons/nest_remote_comfort_sensor.png",
  },
  {
    name: "Kesehatan",
    image: "/src/assets/icons/home_health.png",
  },
  {
    name: "Listrik",
    image: "/src/assets/icons/electric_bolt.png",
  },
  {
    name: "Perabot",
    image: "/src/assets/icons/shelves.png",
  },
  {
    name: "Keperluan Dapur",
    image: "/src/assets/icons/microwave.png",
  },
  {
    name: "Alat Elektronik",
    image: "/src/assets/icons/tv_gen.png",
  },
  {
    name: "Pakaian",
    image: "/src/assets/icons/styler.png",
  },
  {
    name: "Kesehatan",
    image: "/src/assets/icons/home_health.png",
  },
  {
    name: "Lainnya",
    image: "/src/assets/icons/more_horiz.png",
  },
]);
const account = ref(props.accountData[0]);
const listAccount = ref(props.accountData);
const description = ref("");
const calendar = ref("");

if (Object.keys(props.transaction).length != 0) {
  if (props.transaction.type != "debit") {
    pilihPemasukan();
  } else {
    jumlahPengeluaran.value = ref(props.transaction.amount.toString()).value;
    jenisPengeluaran.value = ref(props.transaction.category).value;
    description.value = ref(props.transaction.description).value;
    calendar.value = parseToDateString(props.transaction.createdAt as Date);
    account.value._id = ref(props.transaction.accountId).value;
    isTambahkan.value = false;
  }
}

const submitForm = async () => {
  error.value = "";
  if (isTambahkan.value) {
    await tambahkanPengeluaran();
  } else {
    if (jumlahPengeluaran.value === "") {
      error.value = "Semua field harus diisi";
      return;
    }
    const object = {} as Transaction;
    object._id = props.transaction._id;
    object.userId = props.transaction.userId;
    object.type = props.transaction.type;
    object.amount = parseInt(jumlahPengeluaran.value);
    object.description = description.value;
    object.category = jenisPengeluaran.value;
    object.createdAt = new Date(calendar.value);
    object.accountId = account.value._id as string;
    const err = await editCatatan(object, props.transaction._id as string);
    if (err === "Error Network") {
      error.value = "Terjadi kesalahan";
    }
    isTambahkan.value = false;
  }
  if (error.value === "") {
    emit("close", true);
  }
};

const cancelClick = () => {
  emit("close");
};

const tambahkanPengeluaran = async () => {
  let utc = new Date()
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Jakarta",
    })
    .split("/");
  let today = `${utc[2]}-${utc[0]}-${utc[1]}`;

  if (
    jumlahPengeluaran.value === "" ||
    jenisPengeluaran.value.name === "" ||
    account.value._id === ""
  ) {
    console.log("Semua field harus diisi");
    error.value = "Semua field harus diisi";
  } else if (calendar.value > today) {
    console.log("Tanggal tidak boleh lebih dari hari ini");
    error.value = "Tanggal tidak boleh lebih dari hari ini";
  } else {
    console.log(jenisPengeluaran.value);
    const object: Transaction = {
      type: "debit",
      amount: jumlahPengeluaran.value,
      category: jenisPengeluaran.value,
      accountId: account.value._id as string,
      description: description.value,
      createdAt: calendar.value === "" ? today : calendar.value,
    };
    const err = await addCatatan(object);
    if (err === "Error Network") {
      error.value = "Terjadi kesalahan";
    }
  }
};
</script>

<template>
  <v-container v-show="isTambahkan">
    <v-row class="justify-center mt-4">
      <v-btn
        class="text-xs"
        :class="themeClass.textDark"
        variant="outlined"
        rounded="0"
        @click="pilihPemasukan"
        >Pemasukan</v-btn
      >
      <v-btn
        :class="themeClass.bgMain"
        class="text-xs"
        variant="flat"
        rounded="0"
        >Pengeluaran</v-btn
      >
    </v-row>
  </v-container>
  <div
    class="bg-color-white px-4 mx-4 rounded-lg flex flex-row align-center justify-between mt-4"
  >
    <v-container class="color-icon">
      <h3 class="mb-4 text-center">
        {{ isTambahkan ? "Tambah Pengeluaran" : "Edit Pengeluaran" }}
      </h3>
      <v-text-field
        v-model="jumlahPengeluaran"
        label="Jumlah Pengeluaran"
        class="text-color-main-bocchi"
        variant="outlined"
        :class="themeClass.textDark"
        type="number"
      >
        <template v-slot:prepend-inner>
          <img class="mr-6 mt-1" src="/src/assets/icons/rp.png" alt="rp" />
        </template>
      </v-text-field>
      <v-select
        variant="outlined"
        :class="themeClass.textDark"
        class="text-color-main-bocchi"
        :items="listJenisPengeluaran"
        label="Jenis Pengeluaran"
        v-model="jenisPengeluaran"
      >
        <template v-slot:prepend-inner>
          <img
            class="mr-6"
            src="/src/assets/icons/setting_fill.png"
            alt="setting"
          />
        </template>
        <template v-slot:selection="{ item }">
          <img
            :src="item.value.image"
            class="mr-2 h-6 w-6"
            :class="themeClass.icon"
          />
          {{ item.value.name }}
        </template>
        <template v-slot:item="{ item, props }">
          <v-list-item
            v-bind:="props"
            :title="props.value.name"
            :value="props.value.name"
          >
            <template #title>
              <div class="flex flex-row">
                <img
                  :src="item.value.image"
                  class="mr-2 ml-6 h-6 w-6"
                  :class="themeClass.icon"
                />
                {{ item.value.name }}
              </div>
            </template>
          </v-list-item>
        </template>
      </v-select>
      <v-select
        variant="outlined"
        :class="themeClass.textDark"
        class="text-color-main-bocchi"
        :items="listAccount"
        label="Sumber Dana"
        v-model="account"
      >
        <template v-slot:prepend-inner>
          <img
            class="mr-6"
            src="/src/assets/icons/wallet_alt_fill_black.png"
            alt="wallet"
          />
        </template>
        <template v-slot:selection="{ item }">
          <img
            :src="item.value.image"
            class="mr-2 h-6 w-6"
            :class="themeClass.icon"
          />
          {{ item.value.name }}
        </template>
        <template v-slot:item="{ item, props }">
          <v-list-item
            v-bind:="props"
            :title="props.value._id"
            :value="props.value._id"
          >
            <template #title>
              <div class="flex flex-row">
                <img
                  :src="item.value.image"
                  class="mr-2 ml-6 h-6 w-6"
                  :class="themeClass.icon"
                />
                {{ item.value.name }}
              </div>
            </template>
          </v-list-item>
        </template>
      </v-select>
      <v-textarea
        label="Deskripsi"
        class=""
        :class="themeClass.textDark"
        auto-grow
        rows="3"
        variant="outlined"
        v-model="description"
      >
        <template v-slot:prepend-inner>
          <img
            class="mr-6"
            src="/src/assets/icons/book_open_alt_fill.png"
            alt="book"
          />
        </template>
      </v-textarea>
      <v-text-field
        variant="outlined"
        class=""
        :class="themeClass.textDark"
        type="date"
        label="Tanggal"
        v-model="calendar"
        ><template v-slot:prepend-inner>
          <img
            class="mr-6"
            src="/src/assets/icons/date_range_fill.png"
            alt="book"
          /> </template
      ></v-text-field>
      <p class="text-rose-500">{{ error }}</p>
    </v-container>
  </div>
  <v-container>
    <v-row class="justify-center mt-2">
      <v-spacer></v-spacer
      ><v-btn
        :class="themeClass.bgMain"
        @click="cancelClick"
        class="text-xs mr-2"
        variant="flat"
        >Batal</v-btn
      >

      <v-btn
        @click="submitForm"
        class="text-xs mr-8"
        :class="themeClass.bgMain"
        variant="flat"
        >{{ isTambahkan ? "Tambahkan" : "Edit" }}</v-btn
      ></v-row
    >
  </v-container>
</template>

<style scoped></style>
