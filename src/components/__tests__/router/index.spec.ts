import AppVue from "@/App.vue";
import router from "@/router/index";
import { render } from "@testing-library/vue";
import { beforeAll, describe, it, expect } from "vitest";
import { createVuetify } from "vuetify/lib/framework.mjs";

import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { createPinia, setActivePinia } from "pinia";

describe("Router", () => {
  beforeAll(() => {
    global.ResizeObserver = class ResizeObserver {
      observe() {
        // do nothing
      }
      unobserve() {
        // do nothing
      }
      disconnect() {
        // do nothing
      }
    };
    setActivePinia(createPinia());
  });

  const vuetify = createVuetify({
    components,
    directives,
  });

  it("should render the login page when token is null", async () => {
    localStorage.removeItem("token");
    router.push("/");

    await router.isReady();

    const wrapper = render(AppVue, {
      global: {
        plugins: [router, vuetify],
      },
    });
    expect(wrapper.html()).toContain("Login");
  });

  it("should render the register page when token is not null and path = /register", async () => {
    localStorage.removeItem("token");
    router.push("/register");

    await router.isReady();

    const wrapper = render(AppVue, {
      global: {
        plugins: [router, vuetify],
      },
    });
    expect(wrapper.html()).toContain("Register");
  });

  it("should render the home page when token is not null and path = /home", async () => {
    localStorage.setItem("token", "contoh token");
    router.push("/home");

    await router.isReady();

    const wrapper = render(AppVue, {
      global: {
        plugins: [router, vuetify],
      },
    });
    expect(wrapper.html()).toContain("Home");
  });

  it("should render the profile page when token is not null and path = /profile", async () => {
    localStorage.setItem("token", "contoh token");
    router.push("/profile");

    await router.isReady();

    const wrapper = render(AppVue, {
      global: {
        plugins: [router, vuetify],
      },
    });
    expect(wrapper.html()).toContain("Pengaturan");
  });

  it("should render the rekening page when token is not null and path = /rekening", async () => {
    localStorage.setItem("token", "contoh token");
    router.push("/rekening");

    await router.isReady();

    const wrapper = render(AppVue, {
      global: {
        plugins: [router, vuetify],
      },
    });
    expect(wrapper.html()).toContain("Rekening");
  });

  it("should render the hutang page when token is not null and path = /hutang", async () => {
    localStorage.setItem("token", "contoh token");
    router.push("/hutang");

    await router.isReady();

    const wrapper = render(AppVue, {
      global: {
        plugins: [router, vuetify],
      },
    });
    expect(wrapper.html()).toContain("Hutang");
  });

  it("should render the catatan page when token is not null and path = /catatan", async () => {
    localStorage.setItem("token", "contoh token");
    router.push("/catatan");

    await router.isReady();

    const wrapper = render(AppVue, {
      global: {
        plugins: [router, vuetify],
      },
    });
    expect(wrapper.html()).toContain("Catatan");
  });
});
