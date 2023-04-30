import { describe, it, expect } from "vitest";
import {
  parseNominal,
  parseToDueDate,
  parseToToday,
  parseIntervalDate,
  parseToDateString,
  parseToDateDetail,
} from "@/utils/parse";

describe("Parse", () => {
  it("parseNominal should return correctly", () => {
    // arrange
    const nominalZero = 0;
    const nominal = 10000;

    // act
    const resultZero = parseNominal(nominalZero);
    const result = parseNominal(nominal);

    // assert
    expect(resultZero).toBe("Rp. 0");
    expect(result).toBe(
      nominal
        .toLocaleString("id-ID", {
          style: "currency",
          currency: "IDR",
        })
        .split(",")[0]
    );
  });

  it("parseToDueDate should return correctly", () => {
    // arrange
    const dateNow = new Date();
    const dateYesterday = new Date(dateNow);
    dateYesterday.setDate(dateYesterday.getDate() - 1);
    const dateTomorrow = new Date(dateNow);
    dateTomorrow.setDate(dateTomorrow.getDate() + 1);
    const dateTheDayAfterTomorrow = new Date(dateTomorrow);
    dateTheDayAfterTomorrow.setDate(dateTheDayAfterTomorrow.getDate() + 1);
    const dateSeveralDay = new Date(dateTheDayAfterTomorrow);
    dateSeveralDay.setDate(dateSeveralDay.getDate() + 1);
    const dateSeveralWeek = new Date(dateSeveralDay);
    dateSeveralWeek.setDate(dateSeveralWeek.getDate() + 7);
    const dateSeveralMonth = new Date(dateSeveralWeek);
    dateSeveralMonth.setDate(dateSeveralMonth.getDate() + 30);
    const dateSeveralYear = new Date(dateSeveralMonth);
    dateSeveralYear.setDate(dateSeveralYear.getDate() + 365);

    // act
    const resultNow = parseToDueDate(dateNow);
    const resultYesterday = parseToDueDate(dateYesterday);
    const resultTomorrow = parseToDueDate(dateTomorrow);
    const resultTheDayAfterTomorrow = parseToDueDate(dateTheDayAfterTomorrow);
    const resultSeveralDay = parseToDueDate(dateSeveralDay);
    const resultSeveralWeek = parseToDueDate(dateSeveralWeek);
    const resultSeveralMonth = parseToDueDate(dateSeveralMonth);
    const resultSeveralYear = parseToDueDate(dateSeveralYear);

    // assert
    expect(resultNow).toBe("Hari ini");
    expect(resultYesterday).toBe("Terlewat");
    expect(resultTomorrow).toBe("Besok");
    expect(resultTheDayAfterTomorrow).toBe("Lusa");
    expect(resultSeveralDay).toBe("3 hari lagi");
    expect(resultSeveralWeek).toBe("1 minggu lagi");
    expect(resultSeveralMonth).toBe("1 bulan lagi");
    expect(resultSeveralYear).toBe("1 tahun lagi");
  });

  it("parseToToday should return correctly", () => {
    // arrange
    const daysNow = 0;
    const daysYesterday = 1;
    const daysTheDayBeforeYesterday = 2;
    const daysSeveralDay = 3;
    const daysSeveralWeek = 7;
    const daysSeveralMonth = 30;
    const daysSeveralYear = 365;

    // act
    const resultNow = parseToToday(daysNow);
    const resultYesterday = parseToToday(daysYesterday);
    const resultTheDayBeforeYesterday = parseToToday(daysTheDayBeforeYesterday);
    const resultSeveralDay = parseToToday(daysSeveralDay);
    const resultSeveralWeek = parseToToday(daysSeveralWeek);
    const resultSeveralMonth = parseToToday(daysSeveralMonth);
    const resultSeveralYear = parseToToday(daysSeveralYear);

    // assert
    expect(resultNow).toBe("Hari ini");
    expect(resultYesterday).toBe("Kemarin");
    expect(resultTheDayBeforeYesterday).toBe("Kemarin lusa");
    expect(resultSeveralDay).toBe("3 hari yang lalu");
    expect(resultSeveralWeek).toBe("1 minggu yang lalu");
    expect(resultSeveralMonth).toBe("1 bulan yang lalu");
    expect(resultSeveralYear).toBe("1 tahun yang lalu");
  });

  it("parseIntervalDate should return correct date", () => {
    // arrange
    const intervalZero = 0;
    const interval = 1;
    const dateInterval = new Date();
    dateInterval.setDate(dateInterval.getDate() - interval);

    const date = new Date(dateInterval)
      .toLocaleDateString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "Asia/Jakarta",
      })
      .split("/");

    // act
    const resultZero = parseIntervalDate(intervalZero);
    const result = parseIntervalDate(interval);

    // assert
    expect(resultZero).toBe("terlewat");
    expect(result).toBe(`${date[2]}-${date[0]}-${date[1]}`);
  });

  it("parseToDateString should return correct date", () => {
    // arrange
    const dateNow = new Date();

    //act
    const date = new Date()
      .toLocaleDateString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "Asia/Jakarta",
      })
      .split("/");

    // act
    const result = parseToDateString(dateNow);

    // assert
    expect(result).toBe(`${date[2]}-${date[0]}-${date[1]}`);
  });

  it("parseToDateDetail should return correct date", () => {
    // arrange
    const dateNow = new Date();
    dateNow.setMonth(0);
    const date = new Date()
      .toLocaleDateString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "Asia/Jakarta",
      })
      .split("/");

    // act
    const result = parseToDateDetail(dateNow);

    // assert
    expect(result).toBe(`${date[1]} Januari ${date[2]}`);
  });
});
