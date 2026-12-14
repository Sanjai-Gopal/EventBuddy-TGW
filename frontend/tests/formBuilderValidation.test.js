import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateFormFieldsForSave } from "../src/utils/formBuilderValidation.js";

describe("validateFormFieldsForSave (#191)", () => {
  it("rejects empty field list", () => {
    const res = validateFormFieldsForSave([]);
    assert.equal(res.valid, false);
    assert.match(res.summaryError, /at least one field/i);
  });

  it("rejects required dropdown and radio fields with empty or blank-only options", () => {
    const res = validateFormFieldsForSave([
      { label: "Full Name", type: "text", required: true, options: [] },
      { label: "Track", type: "dropdown", required: true, options: [] },
      { label: "Experience", type: "radio", required: true, options: ["   ", ""] },
    ]);

    assert.equal(res.valid, false);
    assert.equal(res.fieldErrorsByIndex[0], undefined);
    assert.match(res.fieldErrorsByIndex[1], /Track.*dropdown.*at least one non-empty option/i);
    assert.match(res.fieldErrorsByIndex[2], /Experience.*radio.*at least one non-empty option/i);
    assert.equal(res.summaryError, res.fieldErrorsByIndex[1]);
  });

  it("allows optional dropdown/radio without options and required choices with valid options", () => {
    const res = validateFormFieldsForSave([
      { label: "Optional Dietary", type: "dropdown", required: false, options: [] },
      { label: "Size", type: "radio", required: true, options: ["S", "M", "L"] },
    ]);

    assert.equal(res.valid, true);
    assert.deepEqual(res.fieldErrorsByIndex, {});
    assert.equal(res.summaryError, null);
  });
});
