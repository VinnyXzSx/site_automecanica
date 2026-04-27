// ================= MENU MOBILE =================
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav ul");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

// ================= FORMATAÇÃO TELEFONE =================
// funciona para TODOS inputs type="tel"
const telefones = document.querySelectorAll('input[type="tel"]');

telefones.forEach((input) => {
  input.addEventListener("input", () => {
    let numero = input.value.replace(/\D/g, "");

    if (numero.length > 11) {
      numero = numero.slice(0, 11);
    }

    if (numero.length > 6) {
      input.value = `(${numero.slice(0, 2)}) ${numero.slice(2, 7)}-${numero.slice(7)}`;
    } else if (numero.length > 2) {
      input.value = `(${numero.slice(0, 2)}) ${numero.slice(2)}`;
    } else {
      input.value = numero;
    }
  });
});

// ================= CONTADOR =================
const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  let target = +counter.getAttribute("data-target");
  let count = 0;

  function updateCounter() {
    let increment = target / 100;

    if (count < target) {
      count += increment;
      counter.innerText = Math.floor(count);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  }

  updateCounter();
});

// ================= FORMULÁRIO CONTATO =================
const formContato = document.getElementById("formContato");

let enviadoContato = false;
const tempoContato = Date.now();

if (formContato) {
  formContato.addEventListener("submit", function (e) {
    e.preventDefault();

    if (enviadoContato) return;

    const tempoFinal = Date.now();
    if (tempoFinal - tempoContato < 3000) {
      alert("Preencha com calma!");
      return;
    }

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const mensagem = document.getElementById("mensagem").value;

    if (!nome || !telefone) {
      alert("Preencha os campos obrigatórios!");
      return;
    }

    enviadoContato = true;

    const texto =
      `Olá, meu nome é ${nome}%0A` +
      `Telefone: ${telefone}%0A` +
      `Mensagem: ${mensagem}`;

    const numero = "5535997380701";
    window.open(`https://wa.me/${numero}?text=${texto}`, "_blank");
  });
}

// ================= FORMULÁRIO ORÇAMENTO =================
const formOrc = document.getElementById("formOrcamento");

let enviadoOrc = false;
const tempoOrc = Date.now();

if (formOrc) {
  formOrc.addEventListener("submit", function (e) {
    e.preventDefault();

    if (enviadoOrc) return;

    const tempoFinal = Date.now();
    if (tempoFinal - tempoOrc < 3000) {
      alert("Preencha com calma!");
      return;
    }

    const nome = document.getElementById("nomeOrc").value;
    const telefone = document.getElementById("telefoneOrc").value;
    const carro = document.getElementById("carro").value;
    const servico = document.getElementById("servico").value;
    const problema = document.getElementById("problema").value;

    if (!nome || !telefone || !carro) {
      alert("Preencha os campos obrigatórios!");
      return;
    }

    enviadoOrc = true;

    const texto =
      `Olá, gostaria de um orçamento:%0A` +
      `Nome: ${nome}%0A` +
      `Telefone: ${telefone}%0A` +
      `Carro: ${carro}%0A` +
      `Serviço: ${servico}%0A` +
      `Problema: ${problema}`;

    const numero = "5535997380701";
    window.open(`https://wa.me/${numero}?text=${texto}`, "_blank");
  });
}