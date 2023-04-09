<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import type { Transaction, DebtData, AccountData } from "@/types.vue";
import SettingCard from "./SettingCard.vue";
import { parseToDateString } from "@/utils/parse";
import { ref } from "vue";
import {
  getHutang,
  getRekening,
  getCatatan,
  addCatatan,
  addHutang,
  addRekening,
} from "@/utils/backendRepository";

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
  finalCatatan += "catatan,jumlah,kategori,rekening,deskripsi,tanggal\n";
  for (let i = 0; i < Object.keys(dataCatatan).length; i++) {
    let rekening = dataRekening.filter((item) => {
      return item._id == dataCatatan[i].accountId;
    })[0].name;
    let dateCatatan = parseToDateString(dataCatatan[i].createdAt);
    let name = dataCatatan[i].type == "debit" ? "pengeluaran" : "pemasukan";
    finalCatatan += `${name},${dataCatatan[i].amount},${dataCatatan[i].category.name},${rekening},${dataCatatan[i].description},${dateCatatan}\n`;
  }
  return finalCatatan;
}
function hutangObjectToCSV(): string {
  let dataHutang = hutang.value;
  let finalHutang = "";
  finalHutang +=
    "jenis,jumlah,pelanggan,deskripsi,tanggal mulai,tanggal deadline\n";
  for (let i = 0; i < Object.keys(dataHutang).length; i++) {
    let type = dataHutang[i].type == "debit" ? "hutang" : "piutang";
    let startDate = new Date(dataHutang[i].startDate).toLocaleDateString();
    let dueDate = new Date(dataHutang[i].dueDate).toLocaleDateString();
    finalHutang += `${type},${dataHutang[i].amount},${dataHutang[i].name},${dataHutang[i].description},${startDate},${dueDate}\n`;
  }
  return finalHutang;
}
function rekeningObjectToCSV(): string {
  let data = rekening.value;
  let finalData = "";
  finalData += "rekening,nomor rekening,jumlah,deskripsi,\n";
  for (let i = 0; i < Object.keys(data).length; i++) {
    finalData += `${data[i].name},${data[i].number},${data[i].amount},${data[i].description}\n`;
  }
  return finalData;
}

function importFile(e: any) {
  const files = e.currentTarget.files;
  Object.keys(files).forEach((i) => {
    const file = files[i];
    const reader = new FileReader();
    reader.onload = () => {
      let data = reader.result?.toString().split("\n");
      if (data) {
        prosesData(data, i + 1);
      }
    };
    reader.readAsText(file);
  });
}

async function catatanCSVToObject(data: Array<string>) {
  let dataRekening = await getRekening();
  rekening.value = dataRekening.data;
  let category;
  for (let i = 1; i < data.length - 1; i++) {
    let currentline = data[i].split(",");
    let type = currentline[0] == "pengeluaran" ? "debit" : "credit";
    if (type == "debit") {
      category = listJenisPengeluaran.value.filter((item) => {
        return item.name == currentline[2];
      })[0];
    } else {
      category = listJenisPemasukan.value.filter((item) => {
        return item.name == currentline[2];
      })[0];
    }
    let rekeningId = rekening.value.filter((item) => {
      return item.name == currentline[3];
    })[0]._id;
    let obj = {
      type: type,
      amount: parseInt(currentline[1]),
      category: category,
      accountId: rekeningId,
      description: currentline[4],
      createdAt: new Date(currentline[5]),
    };
    addCatatan(obj);
  }
}
function hutangCSVToObject(data: Array<string>) {
  for (let i = 1; i < data.length - 1; i++) {
    let currentline = data[i].split(",");
    let obj = {
      type: currentline[0] == "hutang" ? "debit" : "credit",
      amount: parseInt(currentline[1]),
      name: currentline[2],
      description: currentline[3],
      startDate: new Date(currentline[4]),
      dueDate: new Date(currentline[5]),
    };
    addHutang(obj);
  }
}

function rekeningCSVToObject(data: Array<string>) {
  for (let i = 1; i < data.length - 1; i++) {
    let currentline = data[i].split(",");
    let obj = {
      name: currentline[0],
      number: currentline[1],
      amount: parseInt(currentline[2]),
      description: currentline[3],
      image: listGambar[0].image,
    };
    addRekening(obj);
  }
}

function btnImportClicked() {
  document.querySelector("input")!.click();
}

function prosesData(object: Array<string>, urutan: string) {
  let headers = object[0].split(",");
  let type = headers[0];
  if (type === "jenis") {
    hutangCSVToObject(object);
  } else if (type === "rekening") {
    rekeningCSVToObject(object);
  } else if (type === "catatan") {
    catatanCSVToObject(object);
  } else {
    alert(`File ke -${urutan} tidak valid`);
  }
}

function download(fileName: string, contentType: string, content: any) {
  var a = document.createElement("a");
  var file = new Blob([content], { type: contentType });
  a.href = URL.createObjectURL(file);
  a.download = fileName;
  a.click();
}
</script>
<template>
  <SettingCard :title="`Export/Import`">
    <v-dialog v-model="dialog" persistent width="480">
      <v-card :class="themeClasses.bgSecondary" class="rounded-lg">
        <div class="mb-4">
          <v-row class="p-4"
            ><v-btn @click="deactivateDialog" icon variant="flat">
              <img src="/src/assets/icons/Dell_fill.png" alt="exit" />
            </v-btn>
            <h3 class="text-center ml-36">Export CSV</h3></v-row
          >

          <div
            class="bg-color-white p-4 mx-4 rounded-lg flex flex-row align-center justify-between"
          >
            <v-col>
              <v-row class="justify-center"
                ><div class="mx-4">Export Rekening</div>
                <div class="mx-4">Export Hutang</div>
                <div class="mx-4">Export Catatan</div></v-row
              >
              <v-row class="justify-center mt-4">
                <v-btn
                  :class="themeClasses.bgMain"
                  @click="exportFileRekening"
                  class="text-xs mx-7"
                  >Rekening</v-btn
                >
                <v-btn
                  :class="themeClasses.bgMain"
                  @click="exportFileHutang"
                  class="text-xs mx-6"
                  >Hutang</v-btn
                >
                <v-btn
                  @click="exportFileCatatan"
                  class="text-xs mx-6"
                  :class="themeClasses.bgMain"
                  >Catatan</v-btn
                ></v-row
              ></v-col
            >
          </div>
        </div>
      </v-card>
    </v-dialog>
    <div class="flex flex-row space-x-4">
      <div class="flex-1 border-r pr-2 border-gray-400">
        <p>Export transaksi ke file csv</p>
        <v-btn
          @click="btnExportClicked"
          class="button mt-2 text-xs"
          :class="themeClasses.bgMain"
          >Export</v-btn
        >
      </div>
      <div class="flex-1">
        <p>Import transaksi dari file csv</p>
        <v-btn
          id="import"
          @click="btnImportClicked"
          class="button mt-2 text-xs"
          :class="themeClasses.bgMain"
          >Import</v-btn
        >
        <input hidden multiple type="file" accept=".csv" @change="importFile" />
      </div>
    </div>
  </SettingCard>
</template>
