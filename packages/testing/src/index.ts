// Testing utilities for Obrika monorepo

import type { Mock, VitestUtils } from "vitest";

export { type Mock, type VitestUtils };

/**
 * Creates a mock factory for testing
 */
export function createMockFactory<T>(): () => T {
  return () => ({}) as T;
}

/**
 * Delays execution for testing async flows
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generates test IDs for consistent testing
 */
export function generateTestId(prefix: string = "test"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
