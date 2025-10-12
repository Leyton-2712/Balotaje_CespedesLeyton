import React from "react";
import EscalaLikert from "../Escalas/EscalaLikert";
import BotonesOpcion from "../Botones/BotonesOpcion"; // Asegúrate de que este import esté presente

const Seccion5ParticipacionPolitica = ({ datos, actualizarDato }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        5. Perspectiva de Futuro y Expectativas Nacionales
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Esta sección busca conocer cómo percibes el futuro del país y tu propio
        rol en el desarrollo nacional.
      </p>

      {/* --- Pregunta 1: Expectativas Personales --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ¿Cuán optimista es sobre su futuro en el país?*
        </label>
        <EscalaLikert
          valor={datos.futuro_optimismo_personal}
          onChange={(val) => actualizarDato("futuro_optimismo_personal", val)}
          etiquetas={["Muy pesimista", "Muy optimista"]}
        />
      </div>

      {/* --- Pregunta 2: Oportunidades Laborales --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ¿Cuán optimista es sobre las oportunidades laborales en el futuro?*
        </label>
        <EscalaLikert
          valor={datos.futuro_optimismo_laboral}
          onChange={(val) => actualizarDato("futuro_optimismo_laboral", val)}
          etiquetas={["Muy pesimista", "Muy optimista"]}
        />
      </div>

      {/* --- Pregunta 3: Intención de Migrar --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ¿Tiene intención de migrar al extranjero en los próximos 5 años?*
        </label>
        <BotonesOpcion
          opciones={["Si", "No", "No lo se"]}
          valorActual={datos.futuro_intencion_migrar}
          onChange={(val) => actualizarDato("futuro_intencion_migrar", val)}
        />
      </div>

      {/* --- Pregunta 4: Confianza Electoral --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ¿Cuál es su nivel de confianza en la transparencia electoral?*
        </label>
        <EscalaLikert
          valor={datos.futuro_confianza_electoral}
          onChange={(val) => actualizarDato("futuro_confianza_electoral", val)}
          etiquetas={["Nula", "Total"]}
        />
      </div>
    </div>
  );
};

export default Seccion5ParticipacionPolitica;