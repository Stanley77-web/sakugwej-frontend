import { render, screen } from "@testing-library/vue";
import { describe, it, expect, beforeEach } from "vitest";
import NavigationBar from "@/components/navigation/NavigationBar.vue";
import { createPinia, setActivePinia } from "pinia";

const pages = ["home", "rekening", "catatan", "hutang", "profile"];

describe("NavigationBar", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  // arrange
  it("Anchor home contain font-bold and href /home in home page", async () => {
    render(NavigationBar, {
      props: {
        currentPage: pages[0],
      },
    });
    // act
    const view = await screen.findByText("Home");

    // assert
    expect(view.className).toContain("font-bold");
    expect(view.getAttribute("href")).toBe("/home");
  });

  it("Anchor rekening contain font-bold and href /rekening in rekening page", async () => {
    render(NavigationBar, {
      props: {
        currentPage: pages[1],
      },
    });
    // act

    const view = await screen.findByText("Rekening");

    // assert
    expect(view.className).toContain("font-bold");
    expect(view.getAttribute("href")).toBe("/rekening");
  });

  it("Anchor catatan contain font-bold and href /catatan in catatan page", async () => {
    render(NavigationBar, {
      props: {
        currentPage: pages[2],
      },
    });
    // act

    const view = await screen.findByText("Catatan");

    // assert
    expect(view.className).toContain("font-bold");
    expect(view.getAttribute("href")).toBe("/catatan");
  });

  it("Anchor hutang contain font-bold and href /hutang in hutang page", async () => {
    render(NavigationBar, {
      props: {
        currentPage: pages[3],
      },
    });
    // act

    const view = await screen.findByText("Hutang");

    // assert
    expect(view.className).toContain("font-bold");
    expect(view.getAttribute("href")).toBe("/hutang");
  });

  it("Anchor profile contain font-bold and href /profile in profile page", async () => {
    render(NavigationBar, {
      props: {
        currentPage: pages[4],
      },
    });

    // act
    const view = await screen.findByText("Pengaturan");

    // assert
    expect(view.className).toContain("font-bold");
    expect(view.getAttribute("href")).toBe("/profile");
  });

  it("Log Out Button should remove token and change window location", async () => {
    // arrange
    render(NavigationBar, {
      props: {
        currentPage: pages[0],
      },
    });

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
