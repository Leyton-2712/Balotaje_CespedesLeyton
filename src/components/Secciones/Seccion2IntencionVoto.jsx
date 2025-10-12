import React from "react";
import BotonesOpcion from "../Botones/BotonesOpcion";
import EscalaLikert from "../Escalas/EscalaLikert";

const Seccion2IntencionVoto = ({ datos, actualizarDato }) => {
  const opcionesVoto = [
    {
      label: "Jorge Quiroga Ramirez",
      imagen: "/imagenes/tuto.jpg",
    },
    {
      label: "Rodrigo Paz Pereira",
      imagen: "/imagenes/rodrigo.jpg",
    },
    {
      label: "Indeciso",
      imagen: "/imagenes/indeciso.jpg",
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        2. Intención de Voto y alineamiento ideologico
      </h2>

      {/* --- Intención de Voto --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Si hoy fueran las elecciones ¿Por quién votaría?*
        </label>
        <BotonesOpcion
          opciones={opcionesVoto}
          valorActual={datos.voto_candidato}
          onChange={(val) => actualizarDato("voto_candidato", val)}
        />
      </div>

      {/* --- Seguridad de Voto --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ¿Qué tan seguro está de su decisión?*
        </label>
        <EscalaLikert
          valor={datos.voto_seguridad}
          onChange={(val) => actualizarDato("voto_seguridad", val)}
          etiquetas={["Nada seguro", "Muy seguro"]}
        />
      </div>

      {/* --- Alineamiento Político --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Alineamiento político*
        </label>
        <select
          value={datos.alineamiento_politico}
          onChange={(e) =>
            actualizarDato("alineamiento_politico", e.target.value)
          }
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Seleccione una opción</option>
          <option value="Izquierda">Izquierda</option>
          <option value="Centro-izquierda">Centro-izquierda</option>
          <option value="Centro">Centro</option>
          <option value="Centro-derecha">Centro-derecha</option>
          <option value="Derecha">Derecha</option>
        </select>
      </div>

      {/* --- PREGUNTA AÑADIDA --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ¿Qué tan interesado se considera en temas de política nacional?*
        </label>
        <EscalaLikert
          valor={datos.interes_politico}
          onChange={(val) => actualizarDato("interes_politico", val)}
          etiquetas={["Nada interesado", "Muy interesado"]}
        />
      </div>

      {/* --- PREGUNTA AÑADIDA --- */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ¿Votó usted en la primera vuelta de las elecciones generales?*
        </label>
        <BotonesOpcion
          opciones={["Si", "No"]}
          valorActual={datos.voto_primera_vuelta}
          onChange={(val) => actualizarDato("voto_primera_vuelta", val)}
        />
      </div>
      
    </div>
  );
};

export default Seccion2IntencionVoto;