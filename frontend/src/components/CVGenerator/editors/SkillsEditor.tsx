import React, { useState } from "react";
import { Skills } from "../../../types/cv";
import CloseIcon from "@mui/icons-material/Close";

interface SkillsEditorProps {
  skills: Skills;
  onChange: (skills: Skills) => void;
}

export const SkillsEditor: React.FC<SkillsEditorProps> = ({ skills, onChange }) => {
  // Por posición y no por nombre: el nombre cambia mientras se escribe.
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  // Nombre tipeado que no se puede aplicar porque ya lo usa otra categoría.
  const [rejectedName, setRejectedName] = useState<string | null>(null);

  const toggleCategory = (index: number) => {
    setRejectedName(null);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleUpdateCategory = (oldCategory: string, newCategory: string) => {
    if (newCategory !== oldCategory && newCategory in skills) {
      setRejectedName(newCategory);
      return;
    }
    setRejectedName(null);
    // Se reconstruye el objeto para que la categoría no cambie de lugar.
    onChange(
      Object.fromEntries(
        Object.entries(skills).map(([name, list]) => [name === oldCategory ? newCategory : name, list])
      )
    );
  };

  const handleAddSkill = (category: string) => {
    const updated = { ...skills };
    if (!updated[category].includes("")) {
      updated[category] = [...updated[category], ""];
    }
    onChange(updated);
  };

  const handleUpdateSkill = (category: string, index: number, value: string) => {
    onChange({
      ...skills,
      [category]: skills[category].map((skill, i) => (i === index ? value : skill)),
    });
  };

  const handleRemoveSkill = (category: string, index: number) => {
    const updated = { ...skills };
    updated[category] = updated[category].filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleRemoveCategory = (category: string) => {
    const updated = { ...skills };
    delete updated[category];
    onChange(updated);
    setRejectedName(null);
    setExpandedIndex(null);
  };

  const handleAddCategory = () => {
    let newCategory = "Nueva Categoría";
    for (let n = 2; newCategory in skills; n++) newCategory = `Nueva Categoría ${n}`;
    onChange({ ...skills, [newCategory]: [""] });
    setRejectedName(null);
    setExpandedIndex(Object.keys(skills).length);
  };

  return (
    <div className="space-y-3">
      {Object.entries(skills).map(([category, skillList], categoryIndex) => (
        <div key={categoryIndex} className={`acc ${expandedIndex === categoryIndex ? "acc-open" : ""}`}>
          <button
            onClick={() => toggleCategory(categoryIndex)}
            className="acc-head"
          >
            <p className="acc-title">{category}</p>
            <div className="flex items-center gap-2">
              <span className="text-muted text-xs">{skillList.length} skills</span>
              <svg
                className={`h-5 w-5 text-muted transition-transform ${
                  expandedIndex === categoryIndex ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </button>

          {expandedIndex === categoryIndex && (
            <div className="acc-body space-y-3">
              <div>
                <label className="field-label">
                  Nombre de la Categoría
                </label>
                <input
                  type="text"
                  value={rejectedName ?? category}
                  onChange={(e) => handleUpdateCategory(category, e.target.value)}
                  onBlur={() => setRejectedName(null)}
                  className="input"
                />
                {rejectedName !== null && (
                  <p className="text-xs text-accent-700 mt-1">Ya existe una categoría con ese nombre.</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="field-label !mb-0">Skills</label>
                  <button
                    onClick={() => handleAddSkill(category)}
                    className="btn btn-ghost !min-h-0 !py-1 text-sm"
                  >
                    + Agregar
                  </button>
                </div>
                <div className="space-y-2">
                  {skillList.map((skill, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={skill}
                        onChange={(e) => handleUpdateSkill(category, index, e.target.value)}
                        className="input flex-1"
                        placeholder="Ingresa un skill..."
                      />
                      <button
                        onClick={() => handleRemoveSkill(category, index)}
                        className="btn btn-ghost btn-icon shrink-0"
                      >
                        <CloseIcon sx={{ fontSize: 18 }} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleRemoveCategory(category)}
                className="btn btn-ghost btn-block mt-3"
              >
                Eliminar Categoría
              </button>
            </div>
          )}
        </div>
      ))}

      <button
        onClick={handleAddCategory}
        className="btn btn-secondary btn-dashed btn-block"
      >
        + Agregar Categoría
      </button>
    </div>
  );
};
