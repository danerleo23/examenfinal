function mostrarMensaje() {
    let danza = document.getElementById("danza").value;

    document.getElementById("resultado").textContent =
        "Me gusta mucho la danza " + danza;
}