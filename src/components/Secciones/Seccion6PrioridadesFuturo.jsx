import React from "react";
import EscalaLikert from "../Escalas/EscalaLikert";
import BotonesOpcion from "../Botones/BotonesOpcion";

const Seccion6PrioridadesFuturo = ({ datos, actualizarDato }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        6. Participación Cívica y Política Activa
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Esta sección busca conocer el nivel de involucramiento de las personas
        en la vida democrática.
      </p>

      {/* --- Pregunta 1: Interés en la política --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ¿Usted asiste a debates, marchas o foros políticos?*
        </label>
        <BotonesOpcion
          opciones={["Frecuente", "Ocasional", "Nunca"]}
          valorActual={datos.participacion_asistencia}
          onChange={(val) => actualizarDato("participacion_asistencia", val)}
        />
      </div>

      {/* --- Pregunta 2: Afiliación a partidos políticos --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ¿Usted está afiliado a algún partido político?*
        </label>
        <BotonesOpcion
          opciones={["Si", "No", "Prefiero no responder"]}
          valorActual={datos.participacion_afiliacion}
          onChange={(val) => actualizarDato("participacion_afiliacion", val)}
        />
      </div>

      {/* --- Pregunta 3: Contenido político --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ¿Con qué frecuencia comparte contenido político en redes sociales?*
        </label>
        <BotonesOpcion
          opciones={["Frecuente", "Ocasional", "Nunca"]}
          valorActual={datos.participacion_compartir_redes}
          onChange={(val) =>
            actualizarDato("participacion_compartir_redes", val)
          }
        />
      </div>

      {/* --- Pregunta 4: Confianza en redes sociales --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ¿Cuán confiable cree que es la información que circula en redes
          sociales?*
        </label>
        <EscalaLikert
          valor={datos.participacion_confianza_redes}
          onChange={(val) =>
            actualizarDato("participacion_confianza_redes", val)
          }
          etiquetas={["Nada confiable", "Muy confiable"]}
        />
      </div>
    </div>
  );
};

export default Seccion6PrioridadesFuturo;