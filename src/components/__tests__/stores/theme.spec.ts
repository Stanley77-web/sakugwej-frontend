import { describe, it, expect, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useThemeStore } from "@/stores/theme";

describe("ThemeStore", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });
  it("should return theme classes bocchi when theme is bocchi", () => {
    // arrange
    const themeStore = useThemeStore();

    // act
    themeStore.theme = "bocchi";
    const themeClasses = themeStore.themeClasses;

    // assert
    expect(themeClasses.bgMain).toBe("bg-color-main-bocchi");
    expect(themeClasses.bgSecondary).toBe("bg-color-secondary-bocchi");
    expect(themeClasses.bgDark).toBe("bg-color-dark-bocchi");
    expect(themeClasses.textMain).toBe("text-color-main-bocchi");
    expect(themeClasses.textSecondary).toBe("text-color-secondary-bocchi");
    expect(themeClasses.textDark).toBe("text-color-dark-bocchi");
    expect(themeClasses.borderMain).toBe("border-color-main-bocchi");
    expect(themeClasses.borderDark).toBe("border-color-dark-bocchi");
    expect(themeClasses.icon).toBe("icon-bocchi");
    expect(themeClasses.hover).toBe("hover-bocchi");
  });

  it("should return theme classes ryo when theme is ryo", () => {
    // arrange
    const themeStore = useThemeStore();

    // act
    themeStore.theme = "ryo";
    const themeClasses = themeStore.themeClasses;

    // assert
    expect(themeClasses.bgMain).toBe("bg-color-main-ryo");
    expect(themeClasses.bgSecondary).toBe("bg-color-secondary-ryo");
    expect(themeClasses.bgDark).toBe("bg-color-dark-ryo");
    expect(themeClasses.textMain).toBe("text-color-main-ryo");
    expect(themeClasses.textSecondary).toBe("text-color-secondary-ryo");
    expect(themeClasses.textDark).toBe("text-color-dark-ryo");
    expect(themeClasses.borderMain).toBe("border-color-main-ryo");
    expect(themeClasses.borderDark).toBe("border-color-dark-ryo");
    expect(themeClasses.icon).toBe("icon-ryo");
    expect(themeClasses.hover).toBe("hover-ryo");
  });

  it("should return theme classes nijika when theme is nijika", () => {
    // arrange
    const themeStore = useThemeStore();

    // act
    themeStore.theme = "nijika";
    const themeClasses = themeStore.themeClasses;

    // assert
    expect(themeClasses.bgMain).toBe("bg-color-main-nijika");
    expect(themeClasses.bgSecondary).toBe("bg-color-secondary-nijika");
    expect(themeClasses.bgDark).toBe("bg-color-dark-nijika");
    expect(themeClasses.textMain).toBe("text-color-main-nijika");
    expect(themeClasses.textSecondary).toBe("text-color-secondary-nijika");
    expect(themeClasses.textDark).toBe("text-color-dark-nijika");
    expect(themeClasses.borderMain).toBe("border-color-main-nijika");
    expect(themeClasses.borderDark).toBe("border-color-dark-nijika");
    expect(themeClasses.icon).toBe("icon-nijika");
    expect(themeClasses.hover).toBe("hover-nijika");
  });

  it("should return theme classes kita when theme is kita", () => {
    // arrange
    const themeStore = useThemeStore();

    // act
    themeStore.theme = "kita";
    const themeClasses = themeStore.themeClasses;

    // assert
    expect(themeClasses.bgMain).toBe("bg-color-main-kita");
    expect(themeClasses.bgSecondary).toBe("bg-color-secondary-kita");
    expect(themeClasses.bgDark).toBe("bg-color-dark-kita");
    expect(themeClasses.textMain).toBe("text-color-main-kita");
    expect(themeClasses.textSecondary).toBe("text-color-secondary-kita");
    expect(themeClasses.textDark).toBe("text-color-dark-kita");
    expect(themeClasses.borderMain).toBe("border-color-main-kita");
    expect(themeClasses.borderDark).toBe("border-color-dark-kita");
    expect(themeClasses.icon).toBe("icon-kita");
    expect(themeClasses.hover).toBe("hover-kita");
  });
});
