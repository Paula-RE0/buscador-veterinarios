const boton = document.getElementById("buscar");
const lista = document.getElementById("lista");

boton.addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition((posicion) => {
        const lat = posicion.coords.latitude;
        const lon = posicion.coords.longitude;
        lista.innerHTML = `<li>Estas en: ${lat}, ${lon}</li>`;
    });
});