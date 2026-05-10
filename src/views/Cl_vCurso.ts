import { I_vCurso } from "../interfaces/I_vCurso";
import Cl_mAlumno from "../models/Cl_mAlumno";

const html = String.raw;

export default class Cl_vCurso implements I_vCurso {
  lblNotaPromedio: HTMLLabelElement;
  btNuevoAlumno: HTMLButtonElement;
  tbAlumnos: HTMLTableElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoAlumno = document.getElementById(
      "body_btNuevoAlumno",
    ) as HTMLButtonElement;
    this.lblNotaPromedio = document.getElementById(
      "body_lblNotaPromedio",
    ) as HTMLLabelElement
    this.tbAlumnos = document.getElementById(
      "body_alumnos",
    ) as HTMLTableElement;
  }
  onNuevoAlumno(callback: () => void): void {
    this.btNuevoAlumno.onclick = callback;
  }
  mostrarAlumnos({
    alumnos,
  }: {
    alumnos: Cl_mAlumno[];
  }): void {
    this.tbAlumnos.innerHTML = "";
    alumnos.forEach((alumno) => {
      const tr = document.createElement("tr");
      tr.innerHTML = html`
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
  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
