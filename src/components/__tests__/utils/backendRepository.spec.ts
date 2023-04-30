import { describe, it, expect } from "vitest";
import {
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
} from "@/utils/backendRepository";
import {
  hutangGetResponse,
  rekeningGetResponse,
  catatanGetResponse,
  hutangPostResponse,
  catatanPostResponse,
  rekeningPostResponse,
  hutangPatchResponse,
  catatanPatchResponse,
  rekeningPatchResponse,
  hutangDeleteResponse,
  catatanDeleteResponse,
  rekeningDeleteResponse,
} from "@/components/__tests__/mockApi";
import type { Account, Debt, Transaction } from "@/types.vue";

describe("backendRepository", () => {
  it("addRekening success", async () => {
    const response = await addRekening({
      name: "ertgrdtg",
      number: "342423",
      amount: 3856657,
      description: "afsedf",
      image: "/src/assets/icons/wallet.png",
    });
    expect(response).toEqual(rekeningPostResponse);
  });

  it("addHutang success", async () => {
    const response = await addHutang({
      type: "credit",
      amount: 3856657,
      category: "food",
      accountId: "6448adc691339a6a8109c55b",
      description: "afsedf",
      createdAt: new Date(),
    });
    expect(response).toEqual(hutangPostResponse);
  });

  it("addCatatan success", async () => {
    const response = await addCatatan({
      type: "credit",
      amount: 3856657,
      name: "ertgrdtg",
      description: "afsedf",
      startDate: new Date(),
      dueDate: new Date(),
    });
    expect(response).toEqual(catatanPostResponse);
  });

  it("getRekening success", async () => {
    const response = await getRekening();
    expect(response).toEqual(rekeningGetResponse);
  });

  it("getHutang success", async () => {
    const response = await getHutang();
    expect(response).toEqual(hutangGetResponse);
  });

  it("getCatatan success", async () => {
    const response = await getCatatan();
    expect(response).toEqual(catatanGetResponse);
  });

  it("editRekening success", async () => {
    const response = await editRekening(
      {
        _id: "644a25e6b120ef10abab3e8e",
        userId: "6448adc691339a6a8109c55b",
        name: "ertgrdtg",
        number: "342423",
        amount: 3856657,
        description: "afsedf",
        image: "/src/assets/icons/paid.png",
        priority: -1,
      } as Account,
      "644a25e6b120ef10abab3e8e"
    );
    expect(response).toEqual(rekeningPatchResponse);
  });

  it("editHutang success", async () => {
    const response = await editHutang(
      {
        _id: "644a25e6b120ef10abab3e8e",
        userId: "6448adc691339a6a8109c55b",
        name: "ertgrdtg",
        type: "debit",
        amount: 3856657,
        description: "afsedf",
        startDate: new Date(),
        dueDate: new Date(),
      } as Debt,
      "644a25e6b120ef10abab3e8e"
    );
    expect(response).toEqual(hutangPatchResponse);
  });

  it("editCatatan success", async () => {
    const response = await editCatatan(
      {
        _id: "644a25e6b120ef10abab3e8e",
        userId: "6448adc691339a6a8109c55b",
        type: "debit",
        amount: 3856657,
        description: "afsedf",
        category: {
          name: "food",
          image: "/src/assets/icons/food.png",
        },
        createdAt: new Date(),
      } as Transaction,
      "644a25e6b120ef10abab3e8e"
    );
    expect(response).toEqual(catatanPatchResponse);
  });

  it("deleteRekening success", async () => {
    const response = await deleteRekening("644a25e6b120ef10abab3e8e");
    expect(response).toEqual(rekeningDeleteResponse);
  });

  it("deleteHutang success", async () => {
    const response = await deleteHutang("644a25e6b120ef10abab3e8e");
    expect(response).toEqual(hutangDeleteResponse);
  });

  it("deleteCatatan success", async () => {
    const response = await deleteCatatan("644a25e6b120ef10abab3e8e");
    expect(response).toEqual(catatanDeleteResponse);
  });

  it("deleteSelected success", async () => {
    const response = await deleteSelected("644a25e6b120ef10abab3e8e", "debts");
    expect(response).toEqual(hutangDeleteResponse);
  });

  it("addRekening error", async () => {
    const response = await addRekening(
      {
        name: "ertgrdtg",
        number: "342423",
        amount: 3856657,
        description: "afsedf",
        image: "/src/assets/icons/wallet.png",
      },
      true
    );
    expect(response).toEqual("Error Network");
  });

  it("addHutang error", async () => {
    const response = await addHutang(
      {
        type: "credit",
        amount: 3856657,
        category: "food",
        accountId: "6448adc691339a6a8109c55b",
        description: "afsedf",
        createdAt: new Date(),
      },
      true
    );
    expect(response).toEqual("Error Network");
  });

  it("addCatatan error", async () => {
    const response = await addCatatan(
      {
        type: "credit",
        amount: 3856657,
        name: "ertgrdtg",
        description: "afsedf",
        startDate: new Date(),
        dueDate: new Date(),
      },
      true
    );
    expect(response).toEqual("Error Network");
  });

  it("getRekening error", async () => {
    const response = await getRekening(true);
    expect(response).toEqual("Error Network");
  });

  it("getHutang error", async () => {
    const response = await getHutang(true);
    expect(response).toEqual("Error Network");
  });

  it("getCatatan error", async () => {
    const response = await getCatatan(true);
    expect(response).toEqual("Error Network");
  });

  it("editRekening error", async () => {
    const response = await editRekening(
      {
        _id: "644a25e6b120ef10abab3e8e",
        userId: "6448adc691339a6a8109c55b",
        name: "ertgrdtg",
        number: "342423",
        amount: 3856657,
        description: "afsedf",
        image: "/src/assets/icons/paid.png",
        priority: -1,
      } as Account,
      "644a25e6b120ef10abab3e8e",
      true
    );
    expect(response).toEqual("Error Network");
  });

  it("editHutang error", async () => {
    const response = await editHutang(
      {
        _id: "644a25e6b120ef10abab3e8e",
        userId: "6448adc691339a6a8109c55b",
        name: "ertgrdtg",
        type: "debit",
        amount: 3856657,
        description: "afsedf",
        startDate: new Date(),
        dueDate: new Date(),
      } as Debt,
      "644a25e6b120ef10abab3e8e",
      true
    );
    expect(response).toEqual("Error Network");
  });

  it("editCatatan error", async () => {
    const response = await editCatatan(
      {
        _id: "644a25e6b120ef10abab3e8e",
        userId: "6448adc691339a6a8109c55b",
        type: "debit",
        amount: 3856657,
        description: "afsedf",
        category: {
          name: "food",
          image: "/src/assets/icons/food.png",
        },
        createdAt: new Date(),
      } as Transaction,
      "644a25e6b120ef10abab3e8e",
      true
    );
    expect(response).toEqual("Error Network");
  });

  it("deleteRekening error", async () => {
    const response = await deleteRekening("644a25e6b120ef10abab3e8e", true);
    expect(response).toEqual("Error Network");
  });

  it("deleteHutang error", async () => {
    const response = await deleteHutang("644a25e6b120ef10abab3e8e", true);
    expect(response).toEqual("Error Network");
  });

  it("deleteCatatan error", async () => {
    const response = await deleteCatatan("644a25e6b120ef10abab3e8e", true);
    expect(response).toEqual("Error Network");
  });

  it("deleteSelected error", async () => {
    const response = await deleteSelected(
      "644a25e6b120ef10abab3e8e",
      "debts",
      true
    );
    expect(response).toEqual("Error Network");
  });
});
