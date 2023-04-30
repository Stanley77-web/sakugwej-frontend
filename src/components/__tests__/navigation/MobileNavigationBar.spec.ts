import { render, screen } from "@testing-library/vue";
import { describe, it, expect, beforeEach } from "vitest";
import MobileNavigationBar from "@/components/navigation/MobileNavigationBar.vue";
import { createPinia, setActivePinia } from "pinia";

describe("MobileNavigationBar", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  // arrange
  it("Have anchor href correctly", async () => {
    render(MobileNavigationBar, {});

    // assert
    expect(
      (await screen.getByRole("link", { name: "Home" })).getAttribute("href")
    ).toBe("/home");
    expect(
      (await screen.getByRole("link", { name: "Rekening" })).getAttribute(
        "href"
      )
    ).toBe("/rekening");
    expect(
      (await screen.getByRole("link", { name: "Catatan" })).getAttribute("href")
    ).toBe("/catatan");
    expect(
      (await screen.getByRole("link", { name: "Hutang" })).getAttribute("href")
    ).toBe("/hutang");
    expect(
      (await screen.getByRole("link", { name: "Pengaturan" })).getAttribute(
        "href"
      )
    ).toBe("/profile");
  });

  it("Log Out Button should remove token and change window location", async () => {
    // arrange
    render(MobileNavigationBar, {});

    localStorage.setItem("token", "contoh token");
    global.window = Object.create(window);
    const url = "/profile";
    Object.defineProperty(window, "location", {
      value: {
        href: url,
      },
      writable: true, // possibility to override
    });

    // act
    const view = await screen.findByText("Log Out");
    view.click();

    // assert
    expect(localStorage.getItem("token")).toBe(null);
    expect(window.location.href).toBe("/login");
  });
});
