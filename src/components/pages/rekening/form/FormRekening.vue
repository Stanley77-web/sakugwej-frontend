<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";
import type { Account } from "@/types.vue";
import { addRekening, editRekening } from "@/utils/backendRepository";
import { watch } from "vue";

const { themeClasses } = useThemeStore();
const themeClass = themeClasses;

const props = defineProps<{
  account: Account;
}>();

watch(props, () => {
  error.value = "";
  if (Object.keys(props.account).length != 0) {
    console.log(props.account);
    let index = listGambar.map((e) => e.image).indexOf(props.account.image);
    namaRekening.value = ref(props.account.name).value;
    nomorRekening.value = ref(props.account.number).value;
    nominalAwal.value = ref(props.account.amount.toString()).value;
    gambar.value.image = ref(props.account.image).value;
    gambar.value.name = listGambar[index].name;
    deskripsi.value = ref(props.account.description).value;
    isTambahkan.value = false;
  } else {
    namaRekening.value = "";
    nomorRekening.value = "";
    nominalAwal.value = "";
    gambar.value.image = "/src/assets/icons/pay.png";
    gambar.value.name = "Uang Tunai";
    deskripsi.value = "";
    isTambahkan.value = true;
  }
});

const isTambahkan = ref(true);
const dialog = ref(false);

const namaRekening = ref("");
const nomorRekening = ref("");
const nominalAwal = ref("");
const error = ref("");
const listGambar = [
  {
    name: "Uang Tunai",
    image: "/src/assets/icons/pay.png",
  },
  {
    name: "Valuta Asing",
    image: "/src/assets/icons/paid.png",
  },
  {
    name: "Uang Belanja",
    image: "/src/assets/icons/shopping.png",
  },
  {
    name: "Kartu Kredit/ Debit",
    image: "/src/assets/icons/card.png",
  },
  {
    name: "ATM",
    image: "/src/assets/icons/local_atm.png",
  },
  {
    name: "Tabungan",
    image: "/src/assets/icons/savings.png",
  },
  {
    name: "Dompet",
    image: "/src/assets/icons/wallet.png",
  },

  {
    name: "Kopun",
    image: "/src/assets/icons/redeem.png",
  },
];

const gambar = ref({
  name: "Uang Tunai",
  image: "/src/assets/icons/pay.png",
});
const deskripsi = ref("");

const emit = defineEmits(["close"]);

const activatedDialog = (_dialog: boolean) => {
  dialog.value = _dialog;
};

const cancelClick = () => {
  dialog.value = false;
  emit("close", false);
};

const submitForm = async () => {
  error.value = "";
  if (isTambahkan.value) {
    tambahkanRekening();
  } else {
    const object = {} as Account;
    object._id = props.account._id;
    object.userId = props.account.userId;
    object.name = namaRekening.value;
    object.number = nomorRekening.value;
    object.amount = parseInt(nominalAwal.value);
    object.image = gambar.value.image;
    object.description = deskripsi.value;
    object.priority = props.account.priority;
    const err = await editRekening(object, props.account._id as string);
    if (err === "Error Network") {
      error.value = "Terjadi kesalahan";
    }
  }
  if (!error.value) {
    dialog.value = false;
    emit("close", true);
  }
};

const tambahkanRekening = async () => {
  if (
    namaRekening.value === "" ||
    nominalAwal.value === "" ||
    gambar.value.image === "" ||
    deskripsi.value === ""
  ) {
    error.value = "Semua field harus diisi";
  } else {
    const object: Account = {
      name: namaRekening.value,
      number: nomorRekening.value,
      amount: parseInt(nominalAwal.value),
      image: gambar.value.image,
      description: deskripsi.value,
    };
    const err = await addRekening(object);
    if (err === "Error Network") {
      error.value = "Terjadi kesalahan";
    }
  }
};

defineExpose({
  activatedDialog,
});
</script>

<template>
  <v-dialog v-model="dialog" persistent width="512">
    <v-card :class="themeClass.bgSecondary" class="rounded-lg">
      <div class="mb-4">
        <h3 class="text-center">
          {{ isTambahkan ? "Tambah Rekening" : "Edit Rekening" }}
        </h3>
        <div
          class="bg-color-white px-4 mx-4 rounded-lg flex flex-row align-center justify-between"
        >
          <v-container class="mt-6 color-icon">
            <v-text-field
              v-model="namaRekening"
              label="Nama Rekening"
              :class="themeClasses.textDark"
              variant="outlined"
            >
              <template v-slot:prepend-inner>
                <img
                  class="mr-6"
                  src="/src/assets/icons/wallet_alt_fill_black.png"
                />
              </template>
            </v-text-field>
            <v-text-field
              v-model="nomorRekening"
              label="Nomor Rekening (Opsional)"
              :class="themeClasses.textDark"
              variant="outlined"
              type="number"
            >
              <template v-slot:prepend-inner>
                <img class="mr-6" src="/src/assets/icons/credit_card.png" />
              </template>
            </v-text-field>
            <v-text-field
              v-model="nominalAwal"
              :class="themeClasses.textDark"
              variant="outlined"
              label="Nominal Awal"
              type="number"
            >
              <template v-slot:prepend-inner>
                <img class="mr-6 mt-1" src="/src/assets/icons/rp.png" />
              </template>
            </v-text-field>
            <v-select
              variant="outlined"
              :class="themeClasses.textDark"
              :items="listGambar"
              label="Gambar"
              v-model="gambar"
            >
              <template v-slot:prepend-inner>
                <img class="mr-6" src="/src/assets/icons/image.png" />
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
                  v-bind="props"
                  :title="props.title.name"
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
            <v-textarea
              v-model="deskripsi"
              label="Deskripsi"
              :class="themeClasses.textDark"
              auto-grow
              rows="3"
              variant="outlined"
            >
              <template v-slot:prepend-inner>
                <img
                  class="mr-6"
                  src="/src/assets/icons/book_open_alt_fill.png"
                />
              </template>
            </v-textarea>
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
      </div>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.color-icon .v-icon {
  color: black;
}
</style>
