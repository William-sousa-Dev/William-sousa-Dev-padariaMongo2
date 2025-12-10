document.addEventListener("DOMContentLoaded", () => {
    const btnCadastrar = document.getElementById("btnCadastrar");
    const lojaSection = document.getElementById("lojaSection");
    const cadastroSection = document.getElementById("cadastroSection");
    const btnFinalizar = document.getElementById("btnFinalizar");

    const carrinho = [];

    // --- CADASTRO ---
    btnCadastrar.addEventListener("click", () => {
        const nome = document.getElementById("nome").value.trim();
        const cpf = document.getElementById("cpf").value.trim();
        const email = document.getElementById("email").value.trim();

        if (!nome || !cpf || !email) {
            alert("Preencha todos os campos!");
            return;
        }

        alert(`Cadastro realizado com sucesso! Bem-vindo(a), ${nome}.`);
        cadastroSection.classList.add("hidden");
        lojaSection.classList.remove("hidden");
    });

    // --- FUNÇÕES DO CARRINHO ---
    window.adicionarCarrinho = (nome, preco) => {
        carrinho.push({ nome, preco });
        atualizarCarrinho();
    };

    function atualizarCarrinho() {
        const lista = document.getElementById("carrinho");
        const totalEl = document.getElementById("total");
        lista.innerHTML = "";
        let total = 0;

        carrinho.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
            lista.appendChild(li);
            total += item.preco;
        });

        totalEl.textContent = total.toFixed(2);
    }

    // --- FINALIZAR COMPRA ---
    btnFinalizar.addEventListener("click", () => {
        if (carrinho.length === 0) {
            alert("O carrinho está vazio!");
            return;
        }

        // Mensagem visual de sucesso
        const mensagem = document.createElement("div");
        mensagem.classList.add("mensagem-sucesso");
        mensagem.textContent = "🎉 Compra realizada com sucesso! Obrigado pela preferência. 🥖";
        document.body.appendChild(mensagem);

        // Limpa o carrinho
        carrinho.length = 0;
        atualizarCarrinho();

        // Remove a mensagem após 3 segundos
        setTimeout(() => mensagem.remove(), 3000);
    });
});
