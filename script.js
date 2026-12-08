
const produtos = [
    {
        nome: "Boddy",
        preco: 59.90,
        categoria: "boddy",
        imagem: "https://acdn-us.mitiendanube.com/stores/003/936/354/products/img_2069-bef90bdaae8d70341f17543337835324-480-0.webp"
    },
    {
        nome: "Conjunto",
        preco: 189.90,
        categoria: "conjunto",
        imagem: "https://acdn-us.mitiendanube.com/stores/003/936/354/products/img_2004-88d285d887e215985017543284722932-480-0.webp"
    },
    {
        nome: "Vestido",
        preco: 129.90,
        categoria: "vestido",
        imagem: "https://acdn-us.mitiendanube.com/stores/003/936/354/products/img_2484-9931d0f7ac17e9737d17490350007817-1024-1024.webp"
    },
    {
        nome: "Moletom",
        preco: 149.90,
        categoria: "moletom",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCzx-rBZvERzW-B9SjG07ayj6KNWTxGrIZw2ybtJeo3gWFzTxPtY9bvZRc&s=10"
    }
];

let carrinho = [];

function exibirProdutos(lista = produtos) {
    const area = document.getElementById("listaProdutos");

    area.innerHTML = "";

    lista.forEach((produto, index) => {
        area.innerHTML += `
            <div class="produto">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>R$ ${produto.preco.toFixed(2)}</p>
                <button onclick="adicionarCarrinho(${produtos.indexOf(produto)})">
                    Adicionar ao carrinho
                </button>
            </div>
        `;
    });
}

function buscarProdutos() {
    const texto = document.getElementById("pesquisa").value.toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(texto) ||
        produto.categoria.toLowerCase().includes(texto)
    );

    exibirProdutos(filtrados);
}

function adicionarCarrinho(index) {
    carrinho.push(produtos[index]);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    document.getElementById("quantidade").textContent = carrinho.length;

    const area = document.getElementById("itensCarrinho");

    area.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, index) => {
        total += produto.preco;

        area.innerHTML += `
            <p>
                ${produto.nome} - R$ ${produto.preco.toFixed(2)}
                <button onclick="removerItem(${index})">Remover</button>
            </p>
        `;
    });

    document.getElementById("total").textContent = total.toFixed(2);
}

function removerItem(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function mostrarCarrinho() {
    document.getElementById("carrinho").style.display = "block";
}

function fecharCarrinho() {
    document.getElementById("carrinho").style.display = "none";
}

exibirProdutos();
