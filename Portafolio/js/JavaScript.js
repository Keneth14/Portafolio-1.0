// ANIMACIONES AL HACER SCROLL
const animaciones = document.querySelectorAll("[data-animate]");

function mostrarAnimaciones() {
    animaciones.forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", mostrarAnimaciones);
mostrarAnimaciones();


// FORMULARIO (Aquí pones tu correo)
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Aquí se conectará a tu correo cuando agregues tu backend.");
});
