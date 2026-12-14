const CHOICE_OPTION_REQUIRED_TYPES = new Set(["dropdown", "radio"]);

function normalizeFieldOptions(options) {
  if (!Array.isArray(options)) return [];
  return options
    .map((opt) => (typeof opt === "string" ? opt.trim() : ""))
    .filter((opt) => opt.length > 0);
}

function hasValidChoiceOptions(field) {
  if (!field || !field.required || !CHOICE_OPTION_REQUIRED_TYPES.has(field.type)) {
    return true;
  }
  return normalizeFieldOptions(field.options).length > 0;
}

function validateFormFields(fields) {
  if (!Array.isArray(fields) || fields.length === 0) {
    return {
      valid: false,
      error: "Form title and fields are required.",
      fieldErrors: [],
    };
  }

  const fieldErrors = [];
  fields.forEach((field, index) => {
    if (!hasValidChoiceOptions(field)) {
      const label =
        typeof field?.label === "string" && field.label.trim()
          ? field.label.trim()
          : `Field ${index + 1}`;
      fieldErrors.push({
        index,
        label,
        message: `Field "${label}" (${field.type}) is required and must have at least one non-empty option.`,
      });
    }
  });

  if (fieldErrors.length > 0) {
    return {
      valid: false,
      error: fieldErrors[0].message,
      fieldErrors,
    };
  }

  return { valid: true, error: null, fieldErrors: [] };
}

module.exports = {
  CHOICE_OPTION_REQUIRED_TYPES,
  normalizeFieldOptions,
  hasValidChoiceOptions,
  validateFormFields,
};
