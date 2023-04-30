<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import type {
  Transaction,
  Debt,
  DebtData,
  Account,
  AccountData,
} from "@/types.vue";
import SettingCard from "./card/SettingCard.vue";
import { parseToDateString } from "@/utils/parse";
import {
  getHutang,
  getRekening,
  getCatatan,
  addCatatan,
  addHutang,
  addRekening,
} from "@/utils/backendRepository";
import { ref } from "vue";
import Swal from "sweetalert2";

const { themeClasses } = useThemeStore();

const dialog = ref(false);
const catatan = ref<Transaction[]>({} as Transaction[]);
const hutang = ref<DebtData>([]);
const rekening = ref<AccountData>([]);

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

const deactivateDialog = () => {
  dialog.value = false;
};

const btnExportClicked = () => {
  dialog.value = true;
};

async function exportFileCatatan() {
  let dataCatatan = await getCatatan();
  catatan.value = dataCatatan.data;
  let dataRekening = await getRekening();
  rekening.value = dataRekening.data;
  let hasil = catatanObjectToCSV();
  download("catatan.csv", "text/plain", hasil);
}

async function exportFileRekening() {
  let data = await getRekening();
  rekening.value = data.data;
  let hasil = rekeningObjectToCSV();
  download("rekening.csv", "text/plain", hasil);
}

async function exportFileHutang() {
  let data = await getHutang();
  hutang.value = data.data;
  let hasil = hutangObjectToCSV();
  download("hutang.csv", "text/plain", hasil);
}

function catatanObjectToCSV(): string {
  let dataCatatan = catatan.value;
  let dataRekening = rekening.value;
  let finalCatatan = "";
  finalCatatan +=
    "catatan,type,jumlah,kategori,image,rekening,deskripsi,tanggal\n";
  for (let i = 0; i < Object.keys(dataCatatan).length; i++) {
    let type = dataCatatan[i].type == "debit" ? "Pengeluaran" : "Pemasukan";
    let rawRekeningName = dataRekening.filter((item) => {
      return item._id == dataCatatan[i].accountId;
    })[0];
    let rekeningName = rawRekeningName
      ? rawRekeningName.name
      : "Tidak Terdaftar";
    let dateCatatan = parseToDateString(dataCatatan[i].createdAt as Date);

    finalCatatan += `,${type},${dataCatatan[i].amount},${dataCatatan[i].category.name},${dataCatatan[i].category.image},${rekeningName},${dataCatatan[i].description},${dateCatatan}\n`;
  }
  return finalCatatan;
}
function hutangObjectToCSV(): string {
  let dataHutang = hutang.value;
  let finalHutang = "";
  finalHutang +=
    "hutang,jenis,jumlah,pelanggan,deskripsi,tanggal mulai,tanggal deadline\n";
  for (let i = 0; i < Object.keys(dataHutang).length; i++) {
    let type = dataHutang[i].type == "debit" ? "Hutang" : "Piutang";
    let startDate = parseToDateString(dataHutang[i].startDate as Date);
    let dueDate = parseToDateString(dataHutang[i].dueDate as Date);

    finalHutang += `,${type},${dataHutang[i].amount},${dataHutang[i].name},${dataHutang[i].description},${startDate},${dueDate}\n`;
  }
  return finalHutang;
}
function rekeningObjectToCSV(): string {
  let data = rekening.value;
  let finalData = "";
  finalData +=
    "rekening,id,id pengguna,nama rekening,nomor rekening,jumlah,deskripsi,image,priority\n";
  for (let i = 0; i < Object.keys(data).length; i++) {
    finalData += `,${data[i]._id},${data[i].userId},${data[i].name},${data[i].number},${data[i].amount},${data[i].description},${data[i].image},${data[i].priority}\n`;
  }
  return finalData;
}

const importFile = (e: any) => {
  const files = e.currentTarget.files;
  for (let i = 0; i < Object.keys(files).length; i++) {
    const file = files[i];
    const reader = new FileReader();
    reader.onload = async () => {
      let data = reader.result?.toString().split("\n");
      if (data) {
        return await prosesData(data, i + 1);
      }
    };
    reader.readAsText(file);
    console.log(i);
    setTimeout(() => {}, 5000);
  }
};

const catatanCSVToObject = async (data: Array<string>) => {
  let dataRekening = await getRekening();
  rekening.value = dataRekening.data;
  for (let i = 1; i < data.length - 1; i++) {
    let currentline = data[i].split(",");

    let obj: Transaction = {
      type: currentline[1] == "Pengeluaran" ? "debit" : "credit",
      amount: parseInt(currentline[2]),
      category: {
        name: currentline[3],
        image: currentline[4],
      },
      accountId:
        currentline[5] == "Tidak Terdaftar"
          ? "null"
          : (rekening.value.filter((item) => {
              return item.name == currentline[5];
            })[0]._id as string),
      description: currentline[6],
      createdAt: new Date(currentline[7]),
    };
    const err = await addCatatan(obj);
    if (err === "Error Network") {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `Terdapat kesalahan saat mengimport catatan pada file ke-${i}`,
      });
      return false;
    }
  }
  Swal.fire({
    icon: "success",
    title: "Berhasil",
    text: "Seluruh data catatan berhasil diimport",
  });
  return true;
};

const hutangCSVToObject = async (data: Array<string>) => {
  for (let i = 1; i < data.length - 1; i++) {
    let currentline = data[i].split(",");
    let obj: Debt = {
      type: currentline[1] == "Hutang" ? "debit" : "credit",
      amount: parseInt(currentline[2]),
      name: currentline[3],
      description: currentline[4],
      startDate: new Date(currentline[5]),
      dueDate: new Date(currentline[6]),
    };
    const err = await addHutang(obj);
    if (err === "Error Network") {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `Terdapat kesalahan saat mengimport hutang pada data ke-${i}`,
      });
      return false;
    }
  }
  Swal.fire({
    icon: "success",
    title: "Berhasil",
    text: "Seluruh hutang data berhasil diimport",
  });
  return true;
};

const rekeningCSVToObject = async (data: Array<string>) => {
  for (let i = 1; i < data.length - 1; i++) {
    let currentline = data[i].split(",");
    let obj: Account = {
      _id: currentline[1],
      userId: currentline[2],
      name: currentline[3],
      number: currentline[4],
      amount: parseInt(currentline[5]),
      description: currentline[6],
      image: currentline[7],
      priority: parseInt(currentline[8]),
    };
    const err = await addRekening(obj);
    if (err === "Error Network") {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `Terdapat kesalahan saat mengimport rekening pada data ke-${i}`,
      });
      return false;
    }
  }
  Swal.fire({
    icon: "success",
    title: "Berhasil",
    text: "Seluruh data rekening berhasil diimport",
  });
  return true;
};

function btnImportClicked() {
  document.querySelector("input")!.click();
}

const prosesData = async (object: Array<string>, urutan: number) => {
  let headers = object[0].split(",");
  let type = headers[0];
  if (type === "hutang") {
    return await hutangCSVToObject(object);
  } else if (type === "rekening") {
    return await rekeningCSVToObject(object);
  } else if (type === "catatan") {
    return await catatanCSVToObject(object);
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: `File ke-${urutan} tidak valid`,
    });
    return false;
  }
};

function download(fileName: string, contentType: string, content: any) {
  var a = document.createElement("a");
  var file = new Blob([content], { type: contentType });
  a.href = URL.createObjectURL(file);
  a.download = fileName;
  a.click();
}
</script>
<template>
  <SettingCard :title="`Export/Import`" class="bg-white">
    <v-dialog v-model="dialog" persistent width="480">
      <v-card :class="themeClasses.bgSecondary" class="rounded-lg">
        <div class="mb-4">
          <v-row class="p-4"
            ><v-btn
              @click="deactivateDialog"
              icon
              variant="flat"
              class="absolute"
            >
              <img src="/src/assets/icons/Dell_fill.png" alt="exit" />
            </v-btn>
            <h3 class="mx-auto">Export CSV</h3></v-row
          >

          <div
            class="bg-color-white p-8 mx-4 rounded-lg flex flex-row align-center justify-between"
          >
            <v-row class="justify-center">
              <div class="flex flex-col mb-4">
                <div class="mx-4">Export Rekening</div>
                <v-btn
                  :class="themeClasses.bgMain"
                  @click="exportFileRekening"
                  class="text-xs mx-7"
                  >Rekening</v-btn
                >
              </div>
              <div class="flex flex-col mb-4">
                <div class="mx-4">Export Hutang</div>
                <v-btn
                  :class="themeClasses.bgMain"
                  @click="exportFileHutang"
                  class="text-xs mx-6"
                  >Hutang</v-btn
                >
              </div>
              <div class="flex flex-col">
                <div class="mx-4">Export Catatan</div>
                <v-btn
                  @click="exportFileCatatan"
                  class="text-xs mx-6"
                  :class="themeClasses.bgMain"
                  >Catatan</v-btn
                >
              </div>
            </v-row>
          </div>
        </div>
      </v-card>
    </v-dialog>
    <div class="flex flex-row space-x-4">
      <div class="flex-1 border-r pr-2 border-gray-400">
        <p>Export transaksi ke file csv</p>
        <button
          @click="btnExportClicked"
          class="button mt-2"
          :class="themeClasses.bgMain"
        >
          Export
        </button>
      </div>
      <div class="flex-1">
        <p>Import transaksi dari file csv</p>
        <button
          id="import"
          @click="btnImportClicked"
          class="button mt-2"
          :class="themeClasses.bgMain"
        >
          Import
        </button>
        <input hidden multiple type="file" accept=".csv" @change="importFile" />
      </div>
    </div>
  </SettingCard>
</template>
