const html = String.raw;
export default class Cl_vCurso {
    lblNotaPromedio;
    btNuevoAlumno;
    tbAlumnos;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoAlumno = document.getElementById("body_btNuevoAlumno");
        this.lblNotaPromedio = document.getElementById("body_lblNotaPromedio");
        this.tbAlumnos = document.getElementById("body_alumnos");
    }
    onNuevoAlumno(callback) {
        this.btNuevoAlumno.onclick = callback;
    }
    mostrarAlumnos({ alumnos, }) {
        this.tbAlumnos.innerHTML = "";
        alumnos.forEach((alumno) => {
            const tr = document.createElement("tr");
            tr.innerHTML = html `
        <td>${alumno.cedula}</td>
        <td>${alumno.nombre}</td>
        <td>${alumno.nota1}</td>
        <td>${alumno.nota2}</td>
        <td>${alumno.nota3}</td>
        <td>${alumno.nota}</td>
      `;
            this.tbAlumnos.appendChild(tr);
        });
        //this.lblNotaPromedio.innerHTML = promedio.toFixed(2);
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vCurso.js.map