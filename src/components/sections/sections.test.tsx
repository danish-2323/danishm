import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "../layout/Header";
import { Contact } from "./Contact";

describe("sections", () => {
  it("header shows brand and resume link", () => {
    render(<Header />);
    expect(screen.getByText("dansk")).toBeInTheDocument();
    expect(screen.getByText(/RESUME/)).toBeInTheDocument();
  });
  it("contact postcard has mail and Gmail fallback links", () => {
    render(<Contact />);
    expect(screen.getByText(/Open mail app/)).toBeInTheDocument();
    expect(screen.getByText(/Open in Gmail/)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/I have a problem/)).toBeInTheDocument();
  });
});
