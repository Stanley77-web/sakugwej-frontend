<script lang="ts">
interface ChartDefault {
  [key: string]: {
    amount?: number;
    interval?: string;
    backgroundColor: string;
    graphName: string;
    title: string;
  };
}

// const backendURl = "https://be-sakugwej.noxira.cc/api/v1";
const api = "https://be-sakugwej.noxira.cc/api/v1";
// const api = "http://localhost:3001/api/v1";
// const api = import.meta.env.BACKEND_API_URL;

const chartDefault: ChartDefault = {
  "canvas-1": {
    interval: "day",
    backgroundColor: "defaultMultipelLine",
    graphName: "assetsFlow",
    title: "Aliran Uang",
  },
  "canvas-2": {
    interval: "day",
    backgroundColor: "defaultMultipelLine",
    graphName: "debtsFlow",
    title: "Aliran Hutang",
  },
  "canvas-3": {
    backgroundColor: "defaultStackedBar",
    graphName: "debitsByCategoriesEachMonth",
    title: "Pengeluaran per Kategori Tiap Bulan",
  },
  "canvas-4": {
    backgroundColor: "defaultStackedBar",
    graphName: "creditsByCategoriesEachMonth",
    title: "Pemasukan per Kategori Tiap Bulan",
  },
  "canvas-5": {
    backgroundColor: "defaultPie",
    graphName: "debitsByAccounts",
    title: "Pengeluaran per Rekening",
  },
  "canvas-6": {
    backgroundColor: "defaultPie",
    graphName: "creditsByAccounts",
    title: "Pemasukan per Rekening",
  },
  "canvas-7": {
    amount: 5,
    backgroundColor: "defaultBar",
    graphName: "debitLastXMonths",
    title: "Pengeluaran 5 Bulan Terakhir",
  },
  "canvas-8": {
    amount: 7,
    backgroundColor: "defaultBar",
    graphName: "debitCreditLastXDays",
    title: "Pemasukan vs Pengeluaran 7 Hari Terakhir",
  },
  "canvas-9": {
    amount: 30,
    backgroundColor: "defaultBar",
    graphName: "debitByAccountsLastXDays",
    title: "Pengeluaran per Rekening 30 Hari Terakhir",
  },
  "canvas-10": {
    amount: 30,
    backgroundColor: "defaultBar",
    graphName: "debitByCategoriesLastXDays",
    title: "Pengeluaran per Kategori 30 Hari Terakhir",
  },
  "canvas-11": {
    amount: 30,
    backgroundColor: "defaultBar",
    graphName: "debitCreditLastXDays",
    title: "Pemasukan vs Pengeluaran 30 Hari Terakhir",
  },
  "canvas-12": {
    backgroundColor: "defaultDonut",
    graphName: "debtsVsAsset",
    title: "Utang vs Piutang",
  },
};

export { chartDefault, api };
</script>
