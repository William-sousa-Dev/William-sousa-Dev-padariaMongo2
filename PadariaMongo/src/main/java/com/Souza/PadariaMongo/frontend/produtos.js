const produtos = [
    { nome: "Pão Francês", preco: 0.8 },
    { nome: "Bolo de Cenoura", preco: 12.0 },
    { nome: "Café Expresso", preco: 5.0 },
    { nome: "Croissant", preco: 7.5 },
    { nome: "Sonho de Creme", preco: 6.0 },
];

window.addEventListener("DOMContentLoaded", () => {
    const produtosDiv = document.getElementById("produtos");

    produtos.forEach((p) => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
      <img src="https://via.placeholder.com/100" alt="${p.nome}">
      <h4>${p.nome}</h4>
      <p>R$ ${p.preco.toFixed(2)}</p>
      <button onclick="adicionarCarrinho('${p.nome}', ${p.preco})">Adicionar</button>
    `;
        produtosDiv.appendChild(card);
    });
});
