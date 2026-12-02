import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CVBuilderPage } from "./pages/CVBuilder";

/**
 * Producción: solo el generador de CV, público y sin cuenta.
 * Cualquier otra URL redirige a "/". El routing completo (ATS, login, pagos)
 * se conserva en AppFull.tsx pero no se importa, así no entra al bundle.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CVBuilderPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
