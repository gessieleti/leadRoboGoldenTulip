document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     CONFIG
  ========================= */

  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzedmQxWSysOrYQlP47l4Qds7bCWl334FAyZFzU4sFUJIg-ffSSdD-0T7DgWDMQNXmC/exec";

  /* =========================
     ELEMENTOS DO FORM
  ========================= */

  const form = document.getElementById("formCredenciamento");

  const telefoneInput = document.getElementById("telefone");
  const emailInput = document.getElementById("email");

  const erroTelefone = document.getElementById("erroTelefone");
  const erroEmail = document.getElementById("erroEmail");

  const telefoneRegex = /^\(\d{2}\)\s\d{5}-\d{4}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* =========================
     MÁSCARA TELEFONE
  ========================= */

  if (telefoneInput) {

    telefoneInput.addEventListener("input", function (e) {

      let value = e.target.value.replace(/\D/g, "");

      value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
      value = value.replace(/(\d{5})(\d)/, "$1-$2");

      e.target.value = value;

      validarTelefone();

    });

  }

  /* =========================
     VALIDA TELEFONE
  ========================= */

  function validarTelefone() {

    if (!telefoneInput) return true;

    const telefone = telefoneInput.value;

    if (!telefoneRegex.test(telefone)) {

      if (erroTelefone) erroTelefone.textContent = "Telefone inválido";

      telefoneInput.classList.add("erro-input");
      telefoneInput.classList.remove("sucesso-input");

      return false;

    }

    if (erroTelefone) erroTelefone.textContent = "";

    telefoneInput.classList.remove("erro-input");
    telefoneInput.classList.add("sucesso-input");

    return true;

  }

  /* =========================
     VALIDA EMAIL
  ========================= */

  function validarEmail() {

    if (!emailInput) return true;

    const email = emailInput.value;

    if (!emailRegex.test(email)) {

      if (erroEmail) erroEmail.textContent = "Digite um email válido";

      emailInput.classList.add("erro-input");
      emailInput.classList.remove("sucesso-input");

      return false;

    }

    if (erroEmail) erroEmail.textContent = "";

    emailInput.classList.remove("erro-input");
    emailInput.classList.add("sucesso-input");

    return true;

  }

  if (emailInput) {

    emailInput.addEventListener("input", validarEmail);

  }

  /* =========================
     ENVIO DO CREDENCIAMENTO
  ========================= */

  if (form) {

    form.addEventListener("submit", function (e) {

      e.preventDefault();

      const empresa = document.getElementById("empresa").value;
      const representante = document.getElementById("representante").value;

      const telefoneValido = validarTelefone();
      const emailValido = validarEmail();

      if (!empresa || !representante || !telefoneValido || !emailValido) {
        alert("Preencha todos os campos corretamente.");
        return;
      }

      localStorage.setItem("empresa", empresa);
      localStorage.setItem("representante", representante);
      localStorage.setItem("telefone", telefoneInput.value);
      localStorage.setItem("email", emailInput.value);

      window.location.href = "robots.html";

    });

  }

  /* =========================
     SELEÇÃO DOS ROBÔS
  ========================= */

  const cards = document.querySelectorAll(".robot-card");

  cards.forEach(card => {

    card.addEventListener("click", () => {

      card.classList.toggle("selected");

      const checkbox = card.querySelector("input[type='checkbox']");
      if (checkbox) checkbox.checked = !checkbox.checked;

    });

  });

  /* =========================
     BOTÃO FINALIZAR
  ========================= */

  const botaoFinalizar = document.querySelector(".finalizar button");

  if (botaoFinalizar) {

    botaoFinalizar.addEventListener("click", async () => {

      const empresa = localStorage.getItem("empresa");
      const representante = localStorage.getItem("representante");
      const telefone = localStorage.getItem("telefone");
      const email = localStorage.getItem("email");

      const checkboxes = document.querySelectorAll(
        ".robot-card input[type='checkbox']:checked"
      );

      const robos = [];

      checkboxes.forEach(cb => {
        robos.push(cb.value);
      });

      if (robos.length === 0) {
        alert("Selecione pelo menos um robô.");
        return;
      }

      const dados = {
        empresa: empresa,
        representante: representante,
        telefone: telefone,
        email: email,
        robos: robos
      };

      botaoFinalizar.innerText = "Enviando...";

      try {

        await fetch(SCRIPT_URL, {
          method: "POST",
          body: JSON.stringify(dados)
        });

      } catch (erro) {

        console.error("Erro ao enviar:", erro);

      }

      localStorage.clear();

      /* =========================
         TELA FINAL
      ========================= */

      document.body.innerHTML = `
        <div style="
          height:100vh;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          background:linear-gradient(135deg,#0f2027,#203a43,#2c5364);
          color:white;
          font-family:Poppins;
          text-align:center;
          padding:20px;
        ">

          <h1 style="font-size:40px;margin-bottom:20px;">
            🎉 Obrigado!
          </h1>

          <p style="font-size:18px;margin-bottom:10px;">
            Seu credenciamento foi enviado com sucesso.
          </p>

          <p style="opacity:0.8;margin-bottom:40px;">
            Nossa equipe entrará em contato em breve.
          </p>

          <button id="novoCredenciamento"
            style="
            padding:16px 30px;
            border:none;
            border-radius:30px;
            background:linear-gradient(45deg,#00c6ff,#0072ff);
            color:white;
            font-size:16px;
            cursor:pointer;
            transition:0.3s;
            ">
            Novo Credenciamento
          </button>

        </div>
      `;

      document.getElementById("novoCredenciamento").addEventListener("click", () => {
        window.location.href = "index.html";
      });

    });

  }

});