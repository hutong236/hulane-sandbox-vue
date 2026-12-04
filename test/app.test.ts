import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import App from "../src/App.vue";

describe("App", () => {
  it("renders initial items", () => {
    const wrapper = mount(App, { props: { initialItems: ["需求评审", "编写用例"] } });
    expect(wrapper.findAll("li")).toHaveLength(2);
    expect(wrapper.find("p").text()).toContain("共 2 项");
  });

  it("adds an item through the form", async () => {
    const wrapper = mount(App);
    await wrapper.find("input").setValue("回归沙箱");
    await wrapper.find("form").trigger("submit");
    expect(wrapper.findAll("li")).toHaveLength(1);
    expect(wrapper.find("p").text()).toContain("共 1 项");
  });

  it("rejects blank input", async () => {
    const wrapper = mount(App);
    await wrapper.find("input").setValue("   ");
    await wrapper.find("form").trigger("submit");
    expect(wrapper.findAll("li")).toHaveLength(0);
  });

  it("removes an item", async () => {
    const wrapper = mount(App, { props: { initialItems: ["甲", "乙"] } });
    await wrapper.findAll("li")[0].find("button").trigger("click");
    expect(wrapper.findAll("li")).toHaveLength(1);
    expect(wrapper.findAll("li")[0].text()).toContain("乙");
  });
});
