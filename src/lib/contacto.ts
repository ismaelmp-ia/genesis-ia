export const CORREO = "ismaelm.p@icloud.com";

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
