import { render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HomeContent from "./HomeSections";

test("homepage gallery preview opens images in the lightbox", async () => {
  render(
    <MemoryRouter>
      <HomeContent />
    </MemoryRouter>
  );

  const previews = await waitFor(
    () => {
      const items = Array.from(
        document.querySelectorAll("a.gallery-preview-item")
      );
      expect(items).toHaveLength(4);
      return items;
    },
    { timeout: 5000 }
  );

  previews.forEach((preview) => {
    const href = preview.getAttribute("href");
    expect(href).toMatch(/\.webp$/);
    expect(preview).toHaveAttribute("data-src", href);
  });

  await waitFor(
    () =>
      expect(document.querySelector(".gallery-preview-grid")).toHaveClass(
        "lg-react-element"
      ),
    { timeout: 5000 }
  );
});
