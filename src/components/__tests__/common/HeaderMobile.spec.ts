import { render, screen } from "@testing-library/vue";
import { createVuetify } from "vuetify";
import { describe, it, expect, beforeEach } from "vitest";
import HeaderMobile from "@/components/common/HeaderMobile.vue";
import MobileNavigationBar from "@/components/navigation/MobileNavigationBar.vue";
import { createPinia, setActivePinia } from "pinia";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

describe("HeaderMobile", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });
  const vuetify = createVuetify({
    components,
    directives,
  });
  const viewText = "Title";

  it("render HeaderMobile slot Correctly", async () => {
    // arrange
    render(HeaderMobile, {
      slots: {
        default: viewText,
      },
      global: {
        components: {
          MobileNavigationBar,
        },
        plugins: [vuetify],
      },
    });

    // act
    const view = await screen.findByText(viewText);

    // assert
    expect(view).toBeTruthy();
  });

  it("Menu button should hidden the mobile navigation bar ", async () => {
    // arrange
    render(HeaderMobile, {
      slots: {
        default: viewText,
      },
      data() {
        return {
          drawer: true,
        };
      },
      global: {
        components: {
          MobileNavigationBar,
        },
        plugins: [vuetify],
      },
    });

    // act
    const button = await screen.findByAltText("menu");
    button.click();
    const mobileNavigationBar = await screen.findByTestId("drawer");

    // assert
    expect(button).toBeTruthy();
    expect(mobileNavigationBar.hasAttribute("hidden")).toBeTruthy();
  });
});
