import { useCallback, useEffect, useRef, useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { CVData } from "../types/cv";
import { getTemplate } from "../components/CVTemplates/registry";

/**
 * Genera los bytes del PDF con la plantilla elegida en `data.template`.
 * Preview y descarga llaman siempre a esta función.
 */
export const buildCVPdfBlob = (data: CVData): Promise<Blob> =>
  pdf(getTemplate(data.template).render(data)).toBlob();

interface UseCVPdfResult {
  /** PDF actual, ya renderizado. Es exactamente lo que se descarga. */
  blob: Blob | null;
  /** Hay cambios del editor todavía no reflejados en `blob`. */
  isBuilding: boolean;
  error: string | null;
  /** Genera el PDF con los datos actuales, sin esperar al debounce. */
  buildNow: () => Promise<Blob>;
}

/**
 * Mantiene un PDF sincronizado con los datos del editor.
 * Los cambios se agrupan con un debounce y los builds corren de a uno, en
 * orden: cada uno usa los datos de su propio cambio, y los que quedaron
 * viejos esperando turno se saltean.
 */
export function useCVPdf(data: CVData, debounceMs = 500): UseCVPdfResult {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [isBuilding, setIsBuilding] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Número del último cambio pedido.
  const runId = useRef(0);
  // Cadena de builds: el siguiente arranca cuando termina el anterior.
  const queue = useRef<Promise<void>>(Promise.resolve());
  // Los datos más recientes, para que buildNow() no dependa del debounce.
  const latest = useRef(data);
  latest.current = data;

  useEffect(() => {
    const id = ++runId.current;
    setIsBuilding(true);

    const timer = setTimeout(() => {
      queue.current = queue.current.then(async () => {
        if (id !== runId.current) return;
        try {
          // Aunque entren cambios mientras tanto, se muestra: el preview
          // avanza y el build siguiente lo reemplaza.
          setBlob(await buildCVPdfBlob(data));
          setError(null);
        } catch (err) {
          console.error("Error generando el PDF del CV:", err);
          if (id === runId.current) {
            setError("No se pudo generar el PDF. Revisá los datos del CV.");
          }
        } finally {
          if (id === runId.current) setIsBuilding(false);
        }
      });
    }, debounceMs);

    return () => {
      clearTimeout(timer);
    };
  }, [data, debounceMs]);

  const buildNow = useCallback(() => buildCVPdfBlob(latest.current), []);

  return { blob, isBuilding, error, buildNow };
}
