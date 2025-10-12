import React from "react";
import { Info } from "lucide-react";

const AvisoInicio = ({ onComenzar }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full text-center">
        <Info className="mx-auto mb-4 text-blue-500" size={48} />
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          ENCUESTA PARA LAS ELECCIONES PRESIDENCIALES 2025

        </h1>

        {/* --- TEXTO MODIFICADO --- */}
        <p className="text-gray-700 mb-6 leading-relaxed">
          Esta es una encuesta realizada para el balotaje, cuyos datos serán
          usados para el análisis de datos en la materia de Taller de
          Simulación de Sistemas (TSS).
          Hecha por: Cespedes Valencia Leyton
        </p>
        {/* ------------------------- */}
        
        <button
          onClick={onComenzar}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all"
        >
          Comenzar Encuesta
        </button>
      </div>
    </div>
  );
};

export default AvisoInicio;
