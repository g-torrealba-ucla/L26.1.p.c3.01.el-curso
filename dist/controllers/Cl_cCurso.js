/**
 * LOS ESTUDIANTES
 * Se desea conocer la nota promedio de los alumnos de un curso.
 * Se conoce de cada alumno: nombre, cedula, nota1, nota2 y nota3.
 * La nota de un alumno es la suma de sus 3 notas.
 * La nota promedio es el promedio de las notas de todos los alumnos.
 *
 * Considere que la clase alumno hereda de una clase persona
 * con los atributos: nombre, cedula
 */
import Cl_mCurso from "../models/Cl_mCurso.js";
export default class Cl_cCurso {
    mCurso = new Cl_mCurso();
    vCurso;
    cAlumno;
    // Recibe la vista de la bodega y el controlador del Alumno ya armado
    constructor(vistaCurso, controladorAlumno) {
        this.vCurso = vistaCurso;
        this.cAlumno = controladorAlumno;
        this.vCurso.onNuevoAlumno(() => this.procesar1Alumno());
    }
    procesar1Alumno() {
        this.cAlumno.solicitarAlumno((alumno) => {
            if (alumno !== null) {
                this.mCurso.agregarAlumno(alumno);
                this.vCurso.mostrarAlumnos({
                    alumnos: this.mCurso.alumnos,
                    promedio: this.mCurso.notaPromedio(),
                });
            }
        });
    }
}
//# sourceMappingURL=Cl_cCurso.js.map