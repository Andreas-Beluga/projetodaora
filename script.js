async function carregarProdutos() {
    try {
      const response = await fetch("http://localhost/sisteminha/getProdutos.php");

      const produtos = await response.json();
  
      const container = document.querySelector(".containercards");
      container.innerHTML = "";
  
      produtos.forEach(produto => {
        const card = document.createElement("div");
        card.className = "cardproduto";
  
        card.innerHTML = `
          <img src="${produto.foto}" alt="${produto.nome}">
          <h2>${produto.nome}</h2>
          <p>R$ ${produto.preco}</p>
        `;
  
        container.appendChild(card);
      });
    } catch (error) {
      console.error("Erro ao carregar os produtos:", error);
    }
  }
  
 
  window.addEventListener("DOMContentLoaded", carregarProdutos);
  