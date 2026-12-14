export const CHOICE_OPTION_REQUIRED_TYPES = new Set(["dropdown", "radio"]);

export function getValidChoiceOptions(options) {
  if (!Array.isArray(options)) return [];
  return options
    .map((opt) => (typeof opt === "string" ? opt.trim() : ""))
    .filter((opt) => opt.length > 0);
}

/**
 * Validate custom form fields before saving or publishing.
 *
 * @param {Array<{ label?: string, type?: string, required?: boolean, options?: string[] }>} fields
 * @returns {{ valid: boolean, fieldErrorsByIndex: Record<number, string>, summaryError: string | null }}
 */
export function validateFormFieldsForSave(fields) {
  if (!Array.isArray(fields) || fields.length === 0) {
    return {
      valid: false,
      fieldErrorsByIndex: {},
      summaryError: "Form must have at least one field.",
    };
  }

  const fieldErrorsByIndex = {};
  let summaryError = null;

  fields.forEach((field, index) => {
    if (field?.required && CHOICE_OPTION_REQUIRED_TYPES.has(field.type)) {
      const validOptions = getValidChoiceOptions(field.options);
      if (validOptions.length === 0) {
        const label =
          typeof field.label === "string" && field.label.trim()
            ? field.label.trim()
            : `Field ${index + 1}`;
        const msg = `Field "${label}" (${field.type}) is required and needs at least one non-empty option.`;
        fieldErrorsByIndex[index] = msg;
        if (!summaryError) {
          summaryError = msg;
        }
      }
    }
  });

  return {
    valid: Object.keys(fieldErrorsByIndex).length === 0,
    fieldErrorsByIndex,
    summaryError,
  };
}
