import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Weekend } from "./Weekend";

describe("Weekend", () => {
  it("shows each moment with its day and time", () => {
    render(<Weekend />);
    expect(screen.getAllByRole("article")).toHaveLength(5);
    expect(screen.getByRole("heading", { name: "Judging" }).closest("article")).toHaveTextContent("Sunday1:30 PM");
  });

  it("describes each moment plainly", () => {
    render(<Weekend />);
    expect(screen.getByText("Teams demo what they built. Your judges see firsthand how these students think and solve problems.")).toBeInTheDocument();
  });

  it("describes each photo instead of repeating its title", () => {
    render(<Weekend />);
    for (const article of screen.getAllByRole("article")) {
      const title = article.querySelector("h3")!.textContent!.trim();
      const alt = article.querySelector("img[alt]:not([alt=''])")!.getAttribute("alt")!;
      expect(alt).not.toBe(title);
      expect(alt.length).toBeGreaterThan(title.length);
    }
  });
});
