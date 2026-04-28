import { useState, useCallback } from "react";

/**
 * Reusable form hook with validation support
 * @param {object} initialValues
 * @param {Function} onSubmit - async submit handler
 * @param {Function} validate - optional validation function returning errors object
 */
export function useForm(initialValues = {}, { onSubmit, validate } = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const setValue = useCallback((field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: typeof value === "function" ? value(prev[field]) : value,
    }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
    setSubmitError("");
  }, []);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setSubmitError("");
  }, [initialValues]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setSubmitError("");

      if (validate) {
        const validationErrors = validate(values);
        if (Object.keys(validationErrors).length > 0) {
          setErrors(validationErrors);
          return;
        }
      }

      setIsSubmitting(true);
      try {
        await onSubmit(values);
        reset();
      } catch (err) {
        setSubmitError(err.message || "Something went wrong");
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, validate, onSubmit, reset]
  );

  return {
    values,
    errors,
    isSubmitting,
    submitError,
    setValue,
    setValues,
    reset,
    handleSubmit,
  };
}

