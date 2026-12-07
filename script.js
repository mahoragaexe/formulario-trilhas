const form = document.getElementById('form-inscricao');
const inputData = document.getElementById('data-nascimento');
const inputCpf = document.getElementById('cpf');
const inputEmail = document.getElementById('email');
const inputTelefone = document.getElementById('telefone');
const btnCancelar = document.getElementById('btn-cancelar');

const erroData = document.getElementById('erro-data');
const erroCpf = document.getElementById('erro-cpf');
const erroEmail = document.getElementById('erro-email');
const erroTelefone = document.getElementById('erro-telefone');

function mostrarErro(input, elementoErro, mensagem) {
  input.classList.add('invalido');
  elementoErro.textContent = mensagem;
}

function limparErro(input, elementoErro) {
  input.classList.remove('invalido');
  elementoErro.textContent = '';
}

function validarDataNascimento() {
  const valor = inputData.value.trim();

  if (!valor) {
    mostrarErro(inputData, erroData, 'Informe sua data de nascimento');
    return false;
  }

  const regexData = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const match = valor.match(regexData);

  if (!match) {
    mostrarErro(inputData, erroData, 'Insira uma data válida no formato DD/MM/AAAA');
    return false;
  }

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const ano = Number(match[3]);

  const data = new Date(ano, mes - 1, dia);
  const dataValida =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;

  if (!dataValida || ano < 1900) {
    mostrarErro(inputData, erroData, 'Insira uma data de nascimento válida');
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (data > hoje) {
    mostrarErro(inputData, erroData, 'A data de nascimento não pode ser no futuro');
    return false;
  }

  limparErro(inputData, erroData);
  return true;
}

function validarCpf() {
  const valor = inputCpf.value.trim();

  if (!valor) {
    mostrarErro(inputCpf, erroCpf, 'Informe seu CPF');
    return false;
  }

  if (/[a-zA-Z]/.test(valor)) {
    mostrarErro(inputCpf, erroCpf, 'O CPF deve conter apenas números');
    return false;
  }

  const cpf = valor.replace(/[.\-\s]/g, '');

  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) {
    mostrarErro(inputCpf, erroCpf, 'Insira um CPF válido');
    return false;
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;

  if (resto !== Number(cpf[9])) {
    mostrarErro(inputCpf, erroCpf, 'Insira um CPF válido');
    return false;
  }

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;

  if (resto !== Number(cpf[10])) {
    mostrarErro(inputCpf, erroCpf, 'Insira um CPF válido');
    return false;
  }

  limparErro(inputCpf, erroCpf);
  return true;
}

function validarEmail() {
  const valor = inputEmail.value.trim();

  if (!valor) {
    mostrarErro(inputEmail, erroEmail, 'Informe seu e-mail');
    return false;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!regexEmail.test(valor)) {
    mostrarErro(inputEmail, erroEmail, 'Insira um e-mail válido');
    return false;
  }

  limparErro(inputEmail, erroEmail);
  return true;
}

function validarTelefone() {
  const valor = inputTelefone.value.trim();

  if (!valor) {
    mostrarErro(inputTelefone, erroTelefone, 'Informe seu telefone');
    return false;
  }

  if (/[a-zA-Z]/.test(valor)) {
    mostrarErro(inputTelefone, erroTelefone, 'O telefone não pode conter letras');
    return false;
  }

  const digitos = valor.replace(/[\s()-]/g, '');

  if (!/^\d{10,11}$/.test(digitos) || digitos.startsWith('0')) {
    mostrarErro(inputTelefone, erroTelefone, 'Insira um número de telefone válido');
    return false;
  }

  limparErro(inputTelefone, erroTelefone);
  return true;
}

inputData.addEventListener('blur', validarDataNascimento);
inputCpf.addEventListener('blur', validarCpf);
inputEmail.addEventListener('blur', validarEmail);
inputTelefone.addEventListener('blur', validarTelefone);

inputData.addEventListener('input', () => {
  if (inputData.classList.contains('invalido')) {
    validarDataNascimento();
  }
});

inputCpf.addEventListener('input', () => {
  if (inputCpf.classList.contains('invalido')) {
    validarCpf();
  }
});

inputEmail.addEventListener('input', () => {
  if (inputEmail.classList.contains('invalido')) {
    validarEmail();
  }
});

inputTelefone.addEventListener('input', () => {
  if (inputTelefone.classList.contains('invalido')) {
    validarTelefone();
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const dataOk = validarDataNascimento();
  const cpfOk = validarCpf();
  const emailOk = validarEmail();
  const telefoneOk = validarTelefone();

  if (dataOk && cpfOk && emailOk && telefoneOk) {
    alert('Inscrição realizada com sucesso!');
  }
});

btnCancelar.addEventListener('click', () => {
  form.reset();
  limparErro(inputData, erroData);
  limparErro(inputCpf, erroCpf);
  limparErro(inputEmail, erroEmail);
  limparErro(inputTelefone, erroTelefone);
});
