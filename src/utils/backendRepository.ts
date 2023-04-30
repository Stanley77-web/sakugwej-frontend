import { api } from "@/Constants.vue";
import type { Account, Debt, Transaction } from "@/types.vue";

async function addRekening(rekeningObj: Account, isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/accounts?error=true`;
    } else {
      url = `${api}/accounts`;
    }
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(rekeningObj),
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);
    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}

async function addHutang(hutangObj: Debt, isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/debts?error=true`;
    } else {
      url = `${api}/debts`;
    }
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(hutangObj),
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);
    return data;
  } catch (error: any) {
    console.log(error);
    const errorTest = "Error Network";
    return errorTest;
  }
}

async function addCatatan(
  catatanObj: Transaction,
  isTestError: boolean = false
) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/transactions?error=true`;
    } else {
      url = `${api}/transactions`;
    }
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(catatanObj),
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);
    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}

async function getRekening(isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/accounts?error=true`;
    } else {
      url = `${api}/accounts`;
    }
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    } else {
      return data;
    }
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}
async function getCatatan(isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/transactions?error=true`;
    } else {
      url = `${api}/transactions`;
    }
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    } else {
      return data;
    }
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}
async function getHutang(isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/debts?error=true`;
    } else {
      url = `${api}/debts`;
    }
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    } else {
      return data;
    }
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}

async function deleteRekening(id: string, isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/accounts/${id}?error=true`;
    } else {
      url = `${api}/accounts/${id}`;
    }
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}
async function editRekening(
  rekeningObj: Account,
  id: string,
  isTestError: boolean = false
) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/accounts/${id}?error=true`;
    } else {
      url = `${api}/accounts/${id}`;
    }
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(rekeningObj),
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);
    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}
async function deleteCatatan(id: string, isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/transactions/${id}?error=true`;
    } else {
      url = `${api}/transactions/${id}`;
    }
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}
async function editCatatan(
  catatanObj: Transaction,
  id: string,
  isTestError: boolean = false
) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/transactions/${id}?error=true`;
    } else {
      url = `${api}/transactions/${id}`;
    }
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(catatanObj),
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);
    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}
async function deleteHutang(id: string, isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/debts/${id}?error=true`;
    } else {
      url = `${api}/debts/${id}`;
    }
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);
    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}
async function editHutang(
  hutangObj: Debt,
  id: string,
  isTestError: boolean = false
) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/debts/${id}?error=true`;
    } else {
      url = `${api}/debts/${id}`;
    }
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(hutangObj),
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);
    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}

async function deleteSelected(
  id: string,
  type: string,
  isTestError: boolean = false
) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/${type}/${id}?error=true`;
    } else {
      url = `${api}/${type}/${id}`;
    }
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
  }
}

async function deleteAll(type: string, isTestError: boolean = false) {
  try {
    let url: string;
    if (isTestError) {
      url = `${api}/${type}?error=true`;
    } else {
      url = `${api}/${type}`;
    }
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    return data;
  } catch (error: any) {
    console.log(error.message);
    const errorTest = "Error Network";
    return errorTest;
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
  deleteSelected,
  deleteAll,
};
