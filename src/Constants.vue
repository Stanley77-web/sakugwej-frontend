<script lang="ts">
interface ChartDefault {
  [key: string]: {
    amount?: number;
    backgroundColor: string;
    graphName: string;
  };
}

const backendUrl = "https://be-sakugwej.noxira.cc/api/v1";
// const backendUrl = "http://localhost:3001/api/v1";

const chartDefault: ChartDefault = {
  "canvas-1": {
    amount: 30,
    backgroundColor: "defaultBar",
    graphName: "debitCreditLastXDays",
  },
  "canvas-2": {
    backgroundColor: "defaultPie",
    graphName: "debtsVsAsset",
  },
  "canvas-3": {
    amount: 5,
    backgroundColor: "defaultBar",
    graphName: "debitLastXMonths",
  },
  "canvas-4": {
    amount: 7,
    backgroundColor: "defaultBar",
    graphName: "debitCreditLastXDays",
  },
  "canvas-5": {
    amount: 30,
    backgroundColor: "defaultBar",
    graphName: "debitByAccountsLastXDays",
  },
  "canvas-6": {
    amount: 30,
    backgroundColor: "defaultBar",
    graphName: "debitByCategoriesLastXDays",
  },
};

export { backendUrl, chartDefault };
</script>
