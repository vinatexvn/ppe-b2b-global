import { describe, expect, it } from "vitest";
import { normaliseLocode, parseShipping } from "./shipping";
import type { FieldError } from "./validate";

const run = (body: Record<string, unknown>, country: string | null = "OM") => {
  const errors: FieldError[] = [];
  return { value: parseShipping(body, country ?? undefined, errors), errors };
};

describe("parseShipping", () => {
  it("accepts FOB without a port and normalises case", () => {
    expect(run({ incoterm: "fob" }).value).toEqual({ incoterm: "FOB", portOfLoading: "VNCLI", certificates: [] });
  });

  it("requires a destination port for CIF and DDP", () => {
    for (const incoterm of ["CIF", "DDP"]) {
      expect(run({ incoterm }).errors).toEqual([{ path: "destinationPort", message: `Required for ${incoterm}.` }]);
    }
    expect(run({ incoterm: "DDP", destinationPort: "om soh" }).value?.destinationPort).toBe("OMSOH");
  });

  it("rejects other Incoterms and a missing one", () => {
    expect(run({ incoterm: "EXW" }).errors[0]?.path).toBe("incoterm");
    expect(run({}).errors[0]).toEqual({ path: "incoterm", message: "Required; one of FOB, CIF, DDP." });
    expect(run({ incoterm: 3 }).errors[0]?.path).toBe("incoterm");
  });

  it("checks the port is a UN/LOCODE in the destination country", () => {
    expect(run({ incoterm: "CIF", destinationPort: "Port Sultan" }).errors[0]?.message).toMatch(/UN\/LOCODE/);
    expect(run({ incoterm: "CIF", destinationPort: "AEJEA" }).errors[0]?.message).toBe("Must be a port in OM.");
    expect(run({ incoterm: "CIF", destinationPort: 42 }).errors[0]?.path).toBe("destinationPort");
    // no country known yet: format is still checked, country match is skipped
    expect(run({ incoterm: "CIF", destinationPort: "AEJEA" }, null).errors).toEqual([]);
  });

  it("validates certificate requests and returns them in fixed order", () => {
    expect(run({ incoterm: "FOB", certificates: ["cq", "CO"] }).value?.certificates).toEqual(["CO", "CQ"]);
    expect(run({ incoterm: "FOB", certificates: null }).value?.certificates).toEqual([]);
    expect(run({ incoterm: "FOB", certificates: "CO" }).errors[0]?.path).toBe("certificates");
    expect(run({ incoterm: "FOB", certificates: ["CO", "CE"] }).errors).toEqual([{ path: "certificates[1]", message: "Must be one of CO, CQ." }]);
    expect(run({ incoterm: "FOB", certificates: ["CO", "co"] }).errors).toEqual([{ path: "certificates[1]", message: "Listed twice." }]);
  });
});

describe("normaliseLocode", () => {
  it("strips spaces and dashes, rejects bad shapes", () => {
    expect(normaliseLocode("om-soh")).toBe("OMSOH");
    expect(normaliseLocode("VN CLI")).toBe("VNCLI");
    expect(normaliseLocode("OMSO1")).toBeUndefined(); // 0 and 1 are not used in UN/LOCODE
    expect(normaliseLocode("OMSOHX")).toBeUndefined();
  });
});
