/**
 * useError Hook (ViewModel)
 * Centralized error handling for the application
 * 
 * Single Responsibility: Only manages error state and operations
 * Open/Closed: Extensible error types without modification
 */

import { useState, useCallback } from 'react';

export type ErrorSeverity = 'info' | 'warning' | 'error';

export interface AppError {
  /** Unique identifier for the error */
  id: string;
  /** Error message to display */
  message: string;
  /** Severity level */
  severity: ErrorSeverity;
  /** Original error object if available */
  originalError?: Error | unknown;
  /** Timestamp when error occurred */
  timestamp: Date;
  /** Whether the error has been dismissed */
  dismissed: boolean;
}

export interface UseErrorReturn {
  /** Current errors */
  errors: AppError[];
  /** Most recent error */
  currentError: AppError | null;
  /** Whether there are any active errors */
  hasErrors: boolean;
  /** Add a new error */
  addError: (message: string, severity?: ErrorSeverity, originalError?: unknown) => void;
  /** Dismiss an error by ID */
  dismissError: (id: string) => void;
  /** Dismiss all errors */
  clearErrors: () => void;
  /** Handle async operations with automatic error catching */
  handleAsync: <T>(promise: Promise<T>, errorMessage?: string) => Promise<T | null>;
}

/**
 * Generate unique error ID
 */
const generateErrorId = (): string => {
  return `error_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

/**
 * Hook for centralized error management
 */
export function useError(): UseErrorReturn {
  const [errors, setErrors] = useState<AppError[]>([]);

  const addError = useCallback(
    (message: string, severity: ErrorSeverity = 'error', originalError?: unknown): void => {
      const newError: AppError = {
        id: generateErrorId(),
        message,
        severity,
        originalError,
        timestamp: new Date(),
        dismissed: false,
      };

      setErrors((prev) => [...prev, newError]);

      // Log error for debugging
      if (severity === 'error') {
        console.error('[AppError]', message, originalError);
      } else if (severity === 'warning') {
        console.warn('[AppWarning]', message);
      }
    },
    []
  );

  const dismissError = useCallback((id: string): void => {
    setErrors((prev) =>
      prev.map((error) =>
        error.id === id ? { ...error, dismissed: true } : error
      )
    );
  }, []);

  const clearErrors = useCallback((): void => {
    setErrors([]);
  }, []);

  const handleAsync = useCallback(
    async <T>(promise: Promise<T>, errorMessage?: string): Promise<T | null> => {
      try {
        return await promise;
      } catch (error) {
        addError(
          errorMessage || 'An unexpected error occurred',
          'error',
          error
        );
        return null;
      }
    },
    [addError]
  );

  // Filter active (non-dismissed) errors
  const activeErrors = errors.filter((e) => !e.dismissed);
  const currentError = activeErrors.length > 0 ? activeErrors[activeErrors.length - 1] : null;

  return {
    errors: activeErrors,
    currentError,
    hasErrors: activeErrors.length > 0,
    addError,
    dismissError,
    clearErrors,
    handleAsync,
  };
}
