import React from "react";
import EscalaLikert from "../Escalas/EscalaLikert";
import { criteriosSeccion4 } from "../../data/datosEncuesta";

// Data para la nueva pregunta
const subOpcionesMedios = {
  "Redes Sociales": ["TikTok", "Facebook", "Instagram", "LinkedIn", "Twitter"],
  "Medios Comunicacionales": ["Televisión tradicional", "Radio tradicional"],
  "Medios Digitales": ["Prensa en línea", "Periódicos digitales"],
  "Vínculos sociales": ["Familiares", "Amigos", "Conocidos"],
  "Figuras públicas": ["Influencers", "Periodistas", "Analistas"],
  "Canales institucionales": [
    "Universidades",
    "Foros estudiantiles",
    "Charlas políticas",
  ],
};

const Seccion4EvaluacionCandidatos = ({ datos, actualizarDato }) => (
  <div className="space-y-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">
      4. Percepcion de Candidatos y Atributos
    </h2>
    <p className="text-sm font-bold text-gray-600 mb-6">
      Califique a cada candidato en los siguientes aspectos (1 = Muy malo, 5 =
      Excelente)
    </p>

    {criteriosSeccion4.map(({ key, label }) => (
      <div key={key} className="border-b pb-6 last:border-b-0">
        <h3 className="font-medium text-gray-800 mb-4">{label}</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-blue-700 mb-2 block font-medium">
              Rodrigo Paz
            </label>
            <EscalaLikert
              valor={datos[`candidato_a_${key}`]}
              onChange={(val) => actualizarDato(`candidato_a_${key}`, val)}
              etiquetas={["Muy malo", "Excelente"]}
            />
          </div>
          <div>
            <label className="text-sm text-green-700 mb-2 block font-medium">
              Jorge Tuto Quiroga
            </label>
            <EscalaLikert
              valor={datos[`candidato_b_${key}`]}
              onChange={(val) => actualizarDato(`candidato_b_${key}`, val)}
              etiquetas={["Muy malo", "Excelente"]}
            />
          </div>
        </div>
      </div>
    ))}

    {/* --- SECCIÓN AÑADIDA: MEDIO DE INFLUENCIA --- */}
    <div className="border-t pt-6 mt-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        Medio de Influencia
      </h3>
      <div className="space-y-4">
        {/* Primer Nivel: Categoría Principal */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ¿Cuál es el principal medio por el que recibe información política?*
          </label>
          <select
            value={datos.medio_influencia_principal}
            onChange={(e) => {
              actualizarDato("medio_influencia_principal", e.target.value);
              actualizarDato("medio_influencia_secundario", ""); // Resetea la sub-categoría
            }}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Seleccione un medio principal</option>
            {Object.keys(subOpcionesMedios).map((medio) => (
              <option key={medio} value={medio}>
                {medio}
              </option>
            ))}
          </select>
        </div>

        {/* Segundo Nivel: Sub-categoría (condicional) */}
        {datos.medio_influencia_principal && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Especifique el medio*
            </label>
            <select
              value={datos.medio_influencia_secundario}
              onChange={(e) =>
                actualizarDato("medio_influencia_secundario", e.target.value)
              }
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Seleccione una opción</option>
              {subOpcionesMedios[datos.medio_influencia_principal].map(
                (subMedio) => (
                  <option key={subMedio} value={subMedio}>
                    {subMedio}
                  </option>
                )
              )}
            </select>
          </div>
        )}
      </div>
    </div>
  </div>
);

export default Seccion4EvaluacionCandidatos;