import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import RecommendationHeader from "./index";
import type { EquipLoadSummary } from "../../../lib/types";

beforeEach(() => {
  globalThis.__mockReducedMotion = true;
});

const EQUIP_LOAD: EquipLoadSummary = {
  weaponWeight: 10,
  talismanWeight: 2,
  armorWeight: 20,
  totalWeight: 32,
  maxLoad: 60,
  percent: 53,
  rollCategory: "medium",
};

const renderHeader = (props: Partial<Parameters<typeof RecommendationHeader>[0]> = {}) =>
  render(
    <RecommendationHeader
      bestClassName="Vagabond"
      targetLevel={150}
      equipLoad={EQUIP_LOAD}
      onDownloadPdf={() => {}}
      {...props}
    />,
  );

describe("RecommendationHeader Ko-fi button", () => {
  it("is hidden when no Ko-fi URL is configured", () => {
    renderHeader({ supportUrl: null });
    expect(screen.getByRole("button", { name: /download pdf/i })).toBeTruthy();
    expect(screen.queryByRole("link", { name: /ko-fi/i })).toBeNull();
  });

  it("links to the Ko-fi page in a new tab next to the PDF button", () => {
    renderHeader({ supportUrl: "https://ko-fi.com/tarnished" });
    const link = screen.getByRole("link", { name: /support tarnished builds on ko-fi/i });
    expect(link.getAttribute("href")).toBe("https://ko-fi.com/tarnished");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.textContent).toContain("Support on Ko-fi");
  });

  it("reports the click", () => {
    const onSupportClick = vi.fn();
    renderHeader({ supportUrl: "https://ko-fi.com/tarnished", onSupportClick });
    // Stop jsdom from trying to navigate.
    const link = screen.getByRole("link", { name: /ko-fi/i });
    link.addEventListener("click", (e) => e.preventDefault());
    fireEvent.click(link);
    expect(onSupportClick).toHaveBeenCalledTimes(1);
  });
});
