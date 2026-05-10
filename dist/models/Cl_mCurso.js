export default class Cl_mCurso {
    alumnos = [];
    agregarAlumno(alumno) {
        this.alumnos.push(alumno);
    }
    notaPromedio() {
        let total = 0;
        this.alumnos.forEach((alumno) => (total += alumno.nota));
        return total / this.alumnos.length;
    }
}
//# sourceMappingURL=Cl_mCurso.js.map