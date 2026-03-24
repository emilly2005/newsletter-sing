const form = document.getElementById('form');
const email =document.getElementById('email');

form.addEventListener('submit', (e) =>{
  e.preventDefault();

    if(validarFormulario() ){ 
        window.location.href = 'pagina-sucesso.html';
       form.reset();
    }
}
)

function validarFormulario() {
    const emailValido = validarEmail();

    return (
        emailValido
    );
};

function validarEmail() {
  if (!requisitosEmail(email.value)) {
    setErro(email, "Email inválido");
    return false;
  }
  setSucesso(email);
  return true;
}

function setErro(input, mensagem) {
  const campo = input.parentElement;
  const small = campo.querySelector(".erro");
  small.innerText = mensagem;
}

function setSucesso(input) {
  const campo = input.parentElement;
  const small = campo.querySelector(".erro");
  small.innerText = "";
}

function requisitosEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/*sucesso*/

 function toggleDiv() {
    const div = document.getElementsByClassName('.suceso');
    div.classList.toggle('escondido');
  }