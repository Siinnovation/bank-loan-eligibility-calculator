import { useState } from 'react';
import validationRules from '../api/validation.json';

const useValidation = (initialState) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues({
      ...values,
      [name]: value,
    });

    validateField(name, value);
  };

  const validateField = (fieldName, fieldValue) => {
    const { personalInfo, financialInfo } = validationRules;
    const rule = personalInfo[fieldName] || financialInfo[fieldName];

    if (!rule) return; 

    let fieldError = '';

    if (rule.required && (fieldValue === '' || fieldValue === undefined || fieldValue === null)) {
      fieldError = rule.errorMessage;
    } else if (rule.min !== undefined && Number(fieldValue) < rule.min) {
      fieldError = rule.errorMessage;
    } else if (rule.max !== undefined && Number(fieldValue) > rule.max) {
      fieldError = rule.errorMessage;
    } else if (rule.options && !rule.options.includes(fieldValue)) {
      fieldError = rule.errorMessage;
    }

    setErrors(prevErrors => {
      const newErrors = { ...prevErrors };
      if (fieldError) {
        newErrors[fieldName] = fieldError;
      } else {
        delete newErrors[fieldName];
      }
      return newErrors;
    });
  };

  const validate = () => {
    let newErrors = {};
    const { personalInfo, financialInfo } = validationRules;

    // Validate Personal Info
    for (const key in personalInfo) {
      const rule = personalInfo[key];
      const value = values[key];

      if (rule.required && (value === '' || value === undefined || value === null)) {
        newErrors[key] = rule.errorMessage;
      } else if (rule.min !== undefined && Number(value) < rule.min) {
        newErrors[key] = rule.errorMessage;
      } else if (rule.max !== undefined && Number(value) > rule.max) {
        newErrors[key] = rule.errorMessage;
      } else if (rule.options && !rule.options.includes(value)) {
        newErrors[key] = rule.errorMessage;
      }
    }

    // Validate Financial Info
    for (const key in financialInfo) {
      const rule = financialInfo[key];
      const value = values[key];

      if (rule.required && (value === '' || value === undefined || value === null)) {
        newErrors[key] = rule.errorMessage;
      } else if (rule.min !== undefined && Number(value) < rule.min) {
        newErrors[key] = rule.errorMessage;
      } else if (rule.max !== undefined && Number(value) > rule.max) {
        newErrors[key] = rule.errorMessage;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return { values, setValues, errors, handleChange, validate };
};

export default useValidation;
