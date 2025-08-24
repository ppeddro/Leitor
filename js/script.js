let numeros = [];

function adicionarNumero() {
  const input = document.getElementById("numero");
  const valor = input.value;

  if (valor === "" || isNaN(valor)) {
    alert("Digite um número válido!");
    return;
  }

  const numero = Number(valor);
  numeros.push(numero);

  const li = document.createElement("li");
  li.textContent = numero;
  document.getElementById("lista").appendChild(li);

  input.value = "";
  input.focus();

  atualizarResultados();
}

function atualizarResultados() {
  const qtd = numeros.length;
  const soma = numeros.reduce((acc, n) => acc + n, 0);
  const media = soma / qtd;
  const maior = Math.max(...numeros);
  const menor = Math.min(...numeros);

  document.getElementById("qtd").textContent = qtd;
  document.getElementById("soma").textContent = soma;
  document.getElementById("media").textContent = media.toFixed(2);
  document.getElementById("maior").textContent = maior;
  document.getElementById("menor").textContent = menor;
}

function limparLista() {
  numeros = [];
  document.getElementById("lista").innerHTML = "";
  document.getElementById("qtd").textContent = 0;
  document.getElementById("soma").textContent = 0;
  document.getElementById("media").textContent = 0;
  document.getElementById("maior").textContent = "-";
  document.getElementById("menor").textContent = "-";
}
