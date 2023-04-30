const catatanIntervalGetResponse = {
  message: "Transaction(s) found",
  data: [
    {
      interval: 7,
      notes: [
        {
          _id: "644a262bb120ef10abab3e8f",
          userId: "6448adc691339a6a8109c55b",
          type: "debit",
          amount: 3423424,
          category: {
            name: "Makanan",
            image: "/src/assets/icons/lunch_dining.png",
          },
          accountId: "644a25e6b120ef10abab3e8e",
          description: "edsdcfewfcedfc",
          createdAt: "2023-04-20T00:00:00.000Z",
        },
      ],
    },
    {
      interval: 14,
      notes: [
        {
          _id: "644a1de1b120ef10abab3e8c",
          userId: "6448adc691339a6a8109c55b",
          type: "credit",
          amount: 3424234,
          category: { name: "Gaji", image: "/src/assets/icons/pay.png" },
          accountId: "644a1dd5b120ef10abab3e8b",
          description: "asdawfa",
          createdAt: "2023-04-11T00:00:00.000Z",
        },
      ],
    },
  ],
};

const catatanGetResponse = {
  message: "Transaction(s) found",
  data: [
    {
      _id: "644a262bb120ef10abab3e8f",
      userId: "6448adc691339a6a8109c55b",
      type: "debit",
      amount: 3423424,
      category: {
        name: "Makanan",
        image: "/src/assets/icons/lunch_dining.png",
      },
      accountId: "644a25e6b120ef10abab3e8e",
      description: "edsdcfewfcedfc",
      createdAt: "2023-04-20T00:00:00.000Z",
    },
    {
      _id: "644a1de1b120ef10abab3e8c",
      userId: "6448adc691339a6a8109c55b",
      type: "credit",
      amount: 3424234,
      category: { name: "Gaji", image: "/src/assets/icons/pay.png" },
      accountId: "644a1dd5b120ef10abab3e8b",
      description: "asdawfa",
      createdAt: "2023-04-11T00:00:00.000Z",
    },
  ],
};

const hutangGetResponse = {
  message: "Debt(s) found",
  data: [
    {
      _id: "644a1deeb120ef10abab3e8d",
      userId: "6448adc691339a6a8109c55b",
      type: "debit",
      amount: 3424,
      name: "dsffsedf",
      description: "efesdrfs",
      startDate: "2023-04-19T00:00:00.000Z",
      dueDate: "2023-04-27T00:00:00.000Z",
    },
    {
      _id: "644a2722b120ef10abab3e90",
      userId: "6448adc691339a6a8109c55b",
      type: "credit",
      amount: 31234124,
      name: "fdsferw213",
      description: "fewsdfwf213",
      startDate: "2023-03-30T00:00:00.000Z",
      dueDate: "2023-05-05T00:00:00.000Z",
    },
  ],
};

const rekeningGetResponse = {
  message: "Account(s) found",
  data: [
    {
      _id: "644a25e6b120ef10abab3e8e",
      userId: "6448adc691339a6a8109c55b",
      name: "453524",
      number: "345345345",
      amount: 34543524,
      description: "rtevgbrtdvgbrtg",
      image: "/src/assets/icons/pay.png",
      priority: -1,
    },
    {
      _id: "644a1dd5b120ef10abab3e8b",
      userId: "6448adc691339a6a8109c55b",
      name: "ertgrdtg",
      number: "342423",
      amount: 3856657,
      description: "afsedf",
      image: "/src/assets/icons/paid.png",
      priority: -1,
    },
  ],
};

const hutangPostResponse = {
  message: "Debt added successfully with id 644a3fd0b120ef10abab3e91",
};

const catatanPostResponse = {
  message: "Transaction added successfully with id 644a3fd0b120ef10abab3e91",
};
const rekeningPostResponse = {
  message: "Account added successfully with id 644a3fd0b120ef10abab3e91",
};

const hutangPatchResponse = {
  message: "Debt updated successfully",
};

const catatanPatchResponse = {
  message: "Transaction updated successfully",
};

const rekeningPatchResponse = {
  message: "Account updated successfully",
};

const hutangDeleteResponse = {
  message: "Debt deleted successfully",
};

const catatanDeleteResponse = {
  message: "Transaction deleted successfully",
};

const rekeningDeleteResponse = {
  message: "Account deleted successfully",
};

export {
  catatanIntervalGetResponse,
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
};
