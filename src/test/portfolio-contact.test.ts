import { describe, expect, it } from "vitest";

import { contact } from "@/components/portfolio/portfolio-data";

describe("Portfolio contact details", () => {
  it("uses Mathesh’s corrected public email address", () => {
    expect(contact.email).toBe("matheshmithra2007@gmail.com");
  });
});
