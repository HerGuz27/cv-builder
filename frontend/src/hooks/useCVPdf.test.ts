import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { emptyCVData } from "../data/emptyCV";
import type { CVData } from "../types/cv";
import { useCVPdf } from "./useCVPdf";

// Cada build queda pendiente hasta que el test lo resuelve.
const builds: { nombre: string; finish: () => void }[] = [];

vi.mock("@react-pdf/renderer", () => ({
  pdf: (nombre: string) => ({
    toBlob: () =>
      new Promise((resolve) => {
        builds.push({ nombre, finish: () => resolve(nombre) });
      }),
  }),
}));
vi.mock("../components/CVTemplates/registry", () => ({
  DEFAULT_TEMPLATE: "harvard",
  getTemplate: () => ({ render: (data: CVData) => data.personal.nombre }),
}));

const named = (nombre: string): CVData => ({ ...emptyCVData, personal: { ...emptyCVData.personal, nombre } });
const wait = () => act(async () => void (await vi.advanceTimersByTimeAsync(500)));

beforeEach(() => {
  builds.length = 0;
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

describe("useCVPdf", () => {
  it("si los datos cambian durante un build, termina mostrando los últimos", async () => {
    const { result, rerender } = renderHook(({ d }) => useCVPdf(d), { initialProps: { d: named("A") } });
    await wait();
    rerender({ d: named("An") });
    await wait();
    rerender({ d: named("Ana") });
    await wait();
    expect(builds.map((b) => b.nombre)).toEqual(["A"]);

    await act(async () => builds[0].finish());
    expect(result.current.isBuilding).toBe(true);
    // "An" quedó viejo esperando turno: se saltea.
    expect(builds.map((b) => b.nombre)).toEqual(["A", "Ana"]);

    await act(async () => builds[1].finish());
    expect(result.current.blob).toBe("Ana");
    expect(result.current.isBuilding).toBe(false);
  });
});
