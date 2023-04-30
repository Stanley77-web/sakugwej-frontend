<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";
import { addHutang, editHutang } from "@/utils/backendRepository";
import { parseToDateString } from "@/utils/parse";
import type { Debt } from "@/types.vue";

const { themeClasses } = useThemeStore();

const error = ref("");

const props = defineProps<{
  debt: Debt;
}>();

const isTambahkan = ref(true);

const emit = defineEmits(["close", "pilihan-form"]);

const pilihHutang = () => {
  emit("pilihan-form", true);
};

const jumlahPiutang = ref("");
const namaPelanggan = ref("");
const deskripsi = ref("");
const startDate = ref("");
const dueDate = ref("");

if (Object.keys(props.debt).length != 0) {
  if (props.debt.type != "credit") {
    pilihHutang();
  } else {
    jumlahPiutang.value = ref(props.debt.amount.toString()).value;
    namaPelanggan.value = ref(props.debt.name).value;
    deskripsi.value = ref(props.debt.description).value;
    startDate.value = parseToDateString(props.debt.startDate as Date);
    dueDate.value = parseToDateString(props.debt.dueDate as Date);
    isTambahkan.value = false;
  }
}

const submitForm = async () => {
  error.value = "";
  if (isTambahkan.value) {
    await tambahkanPiutang();
  } else {
    if (
      namaPelanggan.value === "" ||
      jumlahPiutang.value === "" ||
      deskripsi.value === ""
    ) {
      error.value = "Semua field harus diisi";
      return;
    } else if (dueDate.value < startDate.value) {
      error.value = "Tanggal deadline harus setelah tanggal mulai";
      return;
    }
    const object = {} as Debt;
    object._id = props.debt._id;
    object.userId = props.debt.userId;
    object.name = namaPelanggan.value;
    object.type = props.debt.type;
    object.amount = parseInt(jumlahPiutang.value);
    object.description = deskripsi.value;
    object.startDate = new Date(startDate.value);
    object.dueDate = new Date(dueDate.value);
    const err = await editHutang(object, props.debt._id as string);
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
  emit("close", false);
};

const tambahkanPiutang = async () => {
  if (
    jumlahPiutang.value === "" ||
    namaPelanggan.value === "" ||
    deskripsi.value === "" ||
    startDate.value === "" ||
    dueDate.value === ""
  ) {
    console.log("Semua field harus diisi");
    error.value = "Semua field harus diisi";
  } else if (dueDate.value < startDate.value) {
    console.log("Tanggal deadline harus setelah tanggal mulai");
    error.value = "Tanggal deadline harus setelah tanggal mulai";
  } else {
    const object: Debt = {
      type: "credit",
      amount: parseInt(jumlahPiutang.value),
      name: namaPelanggan.value,
      description: deskripsi.value,
      startDate: startDate.value,
      dueDate: dueDate.value,
    };
    const err = await addHutang(object);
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
        @click="pilihHutang"
        class="text-xs"
        :class="themeClasses.textDark"
        variant="outlined"
        rounded="0"
        >Hutang</v-btn
      >
      <v-btn
        :class="themeClasses.bgMain"
        class="text-xs"
        variant="flat"
        rounded="0"
        >Piutang</v-btn
      >
    </v-row>
  </v-container>
  <h3 class="text-center">
    {{ isTambahkan ? "Tambah Piutang" : "Edit Piutang" }}
  </h3>
  <div
    class="bg-color-white px-4 mx-4 rounded-lg flex flex-row align-center justify-between"
  >
    <v-container class="mt-6 color-icon">
      <v-text-field
        label="Jumlah Piutang"
        class=""
        :class="themeClasses.textDark"
        variant="outlined"
        v-model="jumlahPiutang"
        type="number"
      >
        <template v-slot:prepend-inner>
          <img class="mr-6 mt-1" src="/src/assets/icons/rp.png" alt="book" />
        </template>
      </v-text-field>
      <v-text-field
        class=""
        :class="themeClasses.textDark"
        variant="outlined"
        label="Nama Pelanggan"
        v-model="namaPelanggan"
      >
        <template v-slot:prepend-inner>
          <img
            class="mr-6"
            src="/src/assets/icons/User_alt_fill.png"
            alt="book"
          />
        </template>
      </v-text-field>
      <v-textarea
        label="Deskripsi"
        class=""
        :class="themeClasses.textDark"
        auto-grow
        rows="3"
        variant="outlined"
        v-model="deskripsi"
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
        label="Tanggal Mulai Piutang"
        v-model="startDate"
        ><template v-slot:prepend-inner>
          <img
            class="mr-6"
            src="/src/assets/icons/date_range_fill.png"
            alt="book"
          /> </template
      ></v-text-field>
      <v-text-field
        variant="outlined"
        class=""
        :class="themeClasses.textDark"
        type="date"
        label="Tanggal Jatuh Tempo"
        v-model="dueDate"
        ><template v-slot:prepend-inner>
          <img
            class="mr-6"
            src="/src/assets/icons/date_range_fill.png"
            alt="date"
          /> </template
      ></v-text-field>
      <p class="text-rose-500">{{ error }}</p>
    </v-container>
  </div>
  <v-container>
    <v-row class="justify-center mt-2">
      <v-spacer></v-spacer
      ><v-btn
        @click="cancelClick"
        class="text-xs mr-2"
        :class="themeClasses.bgMain"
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
