import { renderHook, act } from '@testing-library/react';
import useValidation from './useValidation';

describe('useValidation Hook', () => {
  const initialState = {
    age: '',
    employmentStatus: '',
    employmentDuration: '',
    monthlyIncome: '',
    monthlyExpenses: '',
    creditScore: '',
  };

  test('should initialize with empty values and no errors', () => {
    const { result } = renderHook(() => useValidation(initialState));

    expect(result.current.values).toEqual(initialState);
    expect(result.current.errors).toEqual({});
  });

  test('should update values when handleChange is called', () => {
    const { result } = renderHook(() => useValidation(initialState));

    act(() => {
      result.current.handleChange({
        target: { name: 'age', value: '35' }
      });
    });

    expect(result.current.values.age).toBe('35');
  });

  test('should validate required fields', () => {
    const { result } = renderHook(() => useValidation(initialState));

    act(() => {
      const isValid = result.current.validate();
      expect(isValid).toBe(false);
    });

    expect(Object.keys(result.current.errors).length).toBeGreaterThan(0);
  });

  test('should pass validation with all required fields filled', () => {
    const { result } = renderHook(() => useValidation(initialState));

    act(() => {
      result.current.setValues({
        age: '35',
        employmentStatus: 'employed',
        employmentDuration: '24',
        monthlyIncome: '25000',
        monthlyExpenses: '15000',
        creditScore: '650',
      });
    });

    let isValid;
    act(() => {
      isValid = result.current.validate();
    });

    // If test fails, log the errors for debugging
    if (!isValid) {
      console.log('Validation errors:', result.current.errors);
    }

    expect(isValid).toBe(true);
    expect(result.current.errors).toEqual({});
  });

  test('should fail validation for age below minimum', () => {
    const { result } = renderHook(() => useValidation(initialState));

    act(() => {
      result.current.handleChange({ target: { name: 'age', value: '16' } });
    });

    act(() => {
      result.current.validate();
    });

    expect(result.current.errors.age).toBe('Age must be between 18 and 65');
  });
});

