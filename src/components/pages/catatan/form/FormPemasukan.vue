<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";
import { addCatatan, editCatatan } from "@/utils/backendRepository";
import type { AccountData, Transaction } from "@/types.vue";
import { parseToDateString } from "@/utils/parse";

const { themeClasses } = useThemeStore();

const error = ref("");

const props = defineProps<{
  transaction: Transaction;
  accountData: AccountData;
  fetchData: () => void;
}>();

const isTambahkan = ref(true);

const emit = defineEmits(["close", "pilihan-form"]);
const pilihPengeluaran = () => {
  emit("pilihan-form", false);
};

const jumlahPemasukan = ref("");
const jenisPemasukan = ref({
  name: "Gaji",
  image: "/src/assets/icons/pay.png",
});
const listJenisPemasukan = ref([
  {
    name: "Gaji",
    image: "/src/assets/icons/wages.png",
  },
  {
    name: "Bonus",
    image: "/src/assets/icons/bonus.png",
  },
  {
    name: "Hadiah",
    image: "/src/assets/icons/gift.png",
  },
  {
    name: "Saham",
    image: "/src/assets/icons/stock.png",
  },
  {
    name: "Penjualan",
    image: "/src/assets/icons/sell.png",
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
  if (props.transaction.type != "credit") {
    pilihPengeluaran();
  } else {
    jumlahPemasukan.value = ref(props.transaction.amount ? props.transaction.amount.toString() : "0").value;
    jenisPemasukan.value = ref(props.transaction.category).value;
    description.value = ref(props.transaction.description).value;
    calendar.value = parseToDateString(props.transaction.createdAt as Date);
    account.value._id = ref(props.transaction.accountId).value;
    isTambahkan.value = false;
  }
}

const submitForm = async () => {
  error.value = "";
  if (isTambahkan.value) {
    await tambahkanPemasukan();
  } else {
    if (jumlahPemasukan.value === "") {
      error.value = "Semua field harus diisi";
      return
    }
    const object = {} as Transaction;
    object._id = props.transaction._id;
    object.userId = props.transaction.userId;
    object.type = props.transaction.type;
    object.amount = parseInt(jumlahPemasukan.value);
    object.description = description.value;
    object.category = jenisPemasukan.value;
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

const tambahkanPemasukan = async () => {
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
    jumlahPemasukan.value === "" ||
    jenisPemasukan.value.name === "" ||
    account.value === undefined ||
    account.value._id === ""
  ) {
    error.value = "Semua field harus diisi";
    console.log("Semua field harus diisi");
  } else if (calendar.value > today) {
    error.value = "Tanggal tidak boleh lebih dari hari ini";
    console.log("Tanggal tidak boleh lebih dari hari ini");
  } else {
    const object: Transaction = {
      type: "credit",
      amount: jumlahPemasukan.value,
      category: jenisPemasukan.value,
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
        :class="themeClasses.bgMain"
        class="text-xs"
        variant="flat"
        rounded="0"
        >Pemasukan</v-btn
      >
      <v-btn
        class="text-xs"
        :class="themeClasses.textDark"
        variant="outlined"
        rounded="0"
        @click="pilihPengeluaran"
        >Pengeluaran</v-btn
      >
    </v-row>
  </v-container>
  <div
    class="bg-color-white px-4 mx-4 rounded-lg flex flex-row align-center justify-between mt-4"
  >
    <v-container class="color-icon">
      <h3 class="text-center mb-4">
        {{ isTambahkan ? "Tambah Pemasukan" : "Edit Pemasukan" }}
      </h3>
      <v-text-field
        v-model="jumlahPemasukan"
        label="Jumlah Pemasukan"
        class=""
        :class="themeClasses.textDark"
        variant="outlined"
        type="number"
      >
        <template v-slot:prepend-inner>
          <img class="mr-6 mt-1" src="/src/assets/icons/rp.png" alt="rp" />
        </template>
      </v-text-field>
      <v-select
        variant="outlined"
        class=""
        :class="themeClasses.textDark"
        :items="listJenisPemasukan"
        label="Jenis Pemasukan"
        v-model="jenisPemasukan"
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
            :class="themeClasses.icon"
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
                  :class="themeClasses.icon"
                />
                {{ item.value.name }}
              </div>
            </template>
          </v-list-item>
        </template>
      </v-select>
      <v-select
        variant="outlined"
        class=""
        :items="listAccount"
        label="Rekening"
        v-model="account"
        :class="themeClasses.textDark"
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
            :class="themeClasses.icon"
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
                  :class="themeClasses.icon"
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
        :class="themeClasses.textDark"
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
        :class="themeClasses.textDark"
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
        :class="themeClasses.bgMain"
        @click="cancelClick"
        class="text-xs mr-2"
        variant="flat"
        >Batal</v-btn
      >
      <v-btn
        @click="submitForm"
        class="text-xs mr-8"
        :class="themeClasses.bgMain"
        variant="flat"
        >{{ isTambahkan ? "Tambahkan" : "Edit" }}</v-btn
      ></v-row
    >
  </v-container>
</template>

<style scoped></style>
