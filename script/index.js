const campos = document.querySelectorAll(".campo")

function verificarCampos () {
    campos.forEach (function (campo) {
        const campoPreenchidoOuNao = campo.querySelector('.preencher').value != ""
        console.log(campoPreenchidoOuNao)

        if (campoPreenchidoOuNao) {
            campo.classList.add('campo-preenchido')
            campo.classList.remove('campo-vazio')
        } else {
            campo.classList.remove('campo-preenchido')
            campo.classList.add('campo-vazio')
        }
    })
}