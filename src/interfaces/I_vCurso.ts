import Cl_mAlumno from "../models/Cl_mAlumno";

// src/interfaces/I_vCurso.ts
export interface I_vCurso {
  // En lugar de exponer el botón HTML, exponemos una acción
  onNuevoAlumno(callback: () => void): void;
  mostrarAlumnos({
    alumnos,
    promedio,
  }: {
    alumnos: Cl_mAlumno[];
    promedio: number;
  }): void;
}
