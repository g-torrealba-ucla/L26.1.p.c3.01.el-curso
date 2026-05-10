import Cl_mAlumno from "./Cl_mAlumno.js";

export default class Cl_mCurso {
  public alumnos: Cl_mAlumno[] = [];

  agregarAlumno(alumno: Cl_mAlumno) {
    this.alumnos.push(alumno);
  }

  notaPromedio(): number {
    let total = 0;
    this.alumnos.forEach((alumno) => (total += alumno.nota));
    return total / this.alumnos.length;
  }
}
