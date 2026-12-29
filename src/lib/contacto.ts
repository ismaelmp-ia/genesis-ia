export const CORREO = "ismaelm.p@icloud.com";
export const TELEFONO = "+34 681 918 256";
export const HORARIO = "Llamadas: lunes a viernes de 9:00 a 21:00, sábados de 9:00 a 14:00";
export const TELEFONO_ENLACE = "+34681918256";

// El chat de Génesis vive en un shadow DOM abierto (`data-forja-widget`), así que
// desde aquí se puede pulsar su burbuja. Si aún no ha cargado, caemos al correo
// en vez de dejar el botón muerto.
export const abrirChat = () => {
  const host = document.querySelector("[data-forja-widget]");
  const burbuja = host?.shadowRoot?.querySelector<HTMLButtonElement>(".burbuja");
  if (burbuja) {
    burbuja.click();
    return;
  }
  window.location.href = `mailto:${CORREO}?subject=Quiero%20automatizar%20mi%20negocio`;
};
