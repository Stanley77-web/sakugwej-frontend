import { backendUrl } from "@/Constants.vue";
import type { Account, Debt, Transaction } from "@/types.vue";

const api = backendUrl;

async function addRekening(rekeningObj: any) {
  try {
    const response = await fetch(`${api}/accounts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(rekeningObj),
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);
  } catch (error: any) {
    console.log(error.message);
  }
}

async function addHutang(hutangObj: any) {
  try {
    const response = await fetch(`${api}/debts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(hutangObj),
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);
  } catch (error) {
    console.log(error);
  }
}

async function addCatatan(catatanObj: any) {
  try {
    const response = await fetch(`${api}/transactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(catatanObj),
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);
  } catch (error: any) {
    console.log(error.message);
  }
}

async function getRekening() {
  try {
    const response = await fetch(`${api}/accounts`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (response.status !== 200) {
      throw new Error(data.message);
    } else {
      return data;
    }
  } catch (error: any) {
    console.log(error.message);
  }
}
async function getCatatan() {
  try {
    const response = await fetch(`${api}/transactions`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (response.status !== 200) {
      throw new Error(data.message);
    } else {
      return data;
    }
  } catch (error: any) {
    console.log(error.message);
  }
}
async function getHutang() {
  try {
    const response = await fetch(`${api}/debts`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (response.status !== 200) {
      throw new Error(data.message);
    } else {
      return data;
    }
  } catch (error: any) {
    console.log(error.message);
  }
}

async function deleteRekening(id: string) {
  try {
    const response = await fetch(`${api}/accounts/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);

    return data;
  } catch (error: any) {
    console.log(error.message);
  }
}
async function editRekening(rekeningObj: Account, id: string) {
  try {
    const response = await fetch(`${api}/accounts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(rekeningObj),
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);
  } catch (error: any) {
    console.log(error.message);
  }
}
async function deleteCatatan(id: string) {
  try {
    const response = await fetch(`${api}/transactions/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);

    return data;
  } catch (error: any) {
    console.log(error.message);
  }
}
async function editCatatan(catatanObj: Transaction, id: string) {
  try {
    const response = await fetch(`${api}/transactions/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(catatanObj),
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);
  } catch (error: any) {
    console.log(error.message);
  }
}
async function deleteHutang(id: string) {
  try {
    const response = await fetch(`${api}/debts/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);

    return data;
  } catch (error: any) {
    console.log(error.message);
  }
}
async function editHutang(hutangObj: Debt, id: string) {
  try {
    const response = await fetch(`${api}/debts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(hutangObj),
    });
    const data = await response.json();

    if (response.status !== 201) throw new Error(data.message);
  } catch (error: any) {
    console.log(error.message);
  }
}

export {
  addRekening,
  addHutang,
  getRekening,
  addCatatan,
  getHutang,
  getCatatan,
  deleteRekening,
  editRekening,
  deleteCatatan,
  editCatatan,
  deleteHutang,
  editHutang,
};
