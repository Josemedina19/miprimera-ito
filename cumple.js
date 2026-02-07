document.addEventListener("DOMContentLoaded", () => {

    const rain = document.createElement("div");
    rain.classList.add("rain");
    document.body.appendChild(rain);

    // 🔹 Solo imágenes de Matheo
    const imagenes = [
        "imagen/jefe.jpg",


    ];

    function crearGorro() {
        const gorro = document.createElement("img");

        // Elegir imagen aleatoria
        const imgSeleccionada = imagenes[Math.floor(Math.random() * imagenes.length)];
        gorro.src = imgSeleccionada;
        gorro.classList.add("gorro");

        // Posición horizontal aleatoria
        gorro.style.left = Math.random() * 100 + "vw";

        // Duración aleatoria
        const duracion = 4 + Math.random() * 3;
        gorro.style.animationDuration = duracion + "s";

        // Tamaño aleatorio
        gorro.style.width = (30 + Math.random() * 30) + "px";

        rain.appendChild(gorro);

        // Eliminar cuando termine
        setTimeout(() => {
            gorro.remove();
        }, duracion * 1000);
    }

    setInterval(crearGorro, 250);
});