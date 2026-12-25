import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Index from "@/pages/Index";

vi.mock("@/lib/generateListing", () => ({
  generateListingLocally: vi.fn(async (data) => `${data.features} — ${data.tone}`),
}));
afterEach(cleanup);

describe("page-only listing versions", () => {
  it("appends Generate and Regenerate results, preserving edits and using current notes", async () => {
    const view = render(<Index />);
    const form = screen.getByRole("button", { name: "Generate Listing Description" }).closest("form")!;
    fireEvent.change(screen.getByLabelText("Key Features & Upgrades"), { target: { value: "patio" } });
    fireEvent.submit(form);
    await screen.findByLabelText("Description version 1");
    fireEvent.change(screen.getByLabelText("Description version 1"), { target: { value: "My edited first version" } });
    fireEvent.change(screen.getByLabelText("Key Features & Upgrades"), { target: { value: "wine cellar" } });
    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }));
    await screen.findByLabelText("Description version 2");
    expect(screen.getByLabelText("Description version 1")).toHaveValue("My edited first version");
    expect(screen.getByLabelText("Description version 2")).toHaveValue("wine cellar — professional");
    fireEvent.submit(form);
    await screen.findByLabelText("Description version 3");
    expect(screen.getAllByRole("button", { name: /^Copy$/ })).toHaveLength(3);
    view.unmount();
    render(<Index />);
    expect(screen.queryByLabelText("Description version 1")).not.toBeInTheDocument();
  });

  it("blocks flagged notes until confirmed and reports removed contact details", async () => {
    render(<Index />);
    const form = screen.getByRole("button", { name: "Generate Listing Description" }).closest("form")!;
    fireEvent.change(screen.getByLabelText("Key Features & Upgrades"), { target: { value: "Families, gate, contact agent@example.com" } });
    fireEvent.submit(form);
    expect(screen.getByRole("alertdialog")).toHaveTextContent("Families");
    expect(screen.getByRole("alertdialog")).toHaveTextContent("gate");
    fireEvent.click(screen.getByRole("button", { name: "Go back and edit" }));
    expect(screen.queryByLabelText("Description version 1")).not.toBeInTheDocument();
    fireEvent.submit(form);
    fireEvent.click(screen.getByRole("button", { name: "Continue anyway" }));
    await screen.findByLabelText("Description version 1");
    expect(screen.getByLabelText("Description version 1")).not.toHaveValue(expect.stringContaining("agent@example.com"));
    expect(screen.getByRole("status")).toHaveTextContent("Removed email addresses");
    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }));
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeInTheDocument());
  });
});