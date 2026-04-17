const produtos = [
    {id:1, nome:"Calvão Clássico", desc:"Pão australiano, 180g de carne, cheddar e alface.", descComp:"O original! Pão tostado, blend angus, cheddar derretido e molho secreto.", preco:29.90, img:"imagens/classico.jpg"},
    {id:2, nome:"Careca Bacon", desc:"Muita carne, bacon crocante e barbecue.", descComp:"Burger duplo, bacon defumado, cebola caramelizada e molho barbecue.", preco:39.90, img:"imagens/bacon.jpg"},
    {id:3, nome:"Calvo Veg", desc:"Burger de grão-de-bico, abacate e rúcula.", descComp:"Hambúrguer vegetal de grão-de-bico, abacate, rúcula e maionese vegana.", preco:32.90, img:"imagens/veg.jpg"},
    {id:4, nome:"Calvo Supreme", desc:"Double cheddar, cebola crispy e picles.", descComp:"Dois hambúrgueres, cheddar em dobro, cebola crispy e molho picante.", preco:45.90, img:"imagens/supreme.jpg"}
];

let carrinho = [];
let produtoAtual = null;

function mostrarCardapio() {
    const grid = document.getElementById('cardapioGrid');
    if(!grid) return;
    grid.innerHTML = '';
    produtos.forEach(p => {
        grid.innerHTML += `
            <div class="card">
                <img class="card-img" src="${p.img}" onerror="this.src='https://placehold.co/400x200/1a1a1a/e63946?text=${p.nome}'">
                <div class="card-info">
                    <h3>${p.nome}</h3>
                    <p class="desc">${p.desc}</p>
                    <p class="price">R$ ${p.preco.toFixed(2)}</p>
                    <div class="card-buttons">
                        <button class="btn-detalhes" onclick="abrirModal(${p.id})">Ver</button>
                        <button class="btn-add" onclick="adicionarAoCarrinho(${p.id})">+ Carrinho</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function abrirModal(id) {
    produtoAtual = produtos.find(p => p.id === id);
    document.getElementById('modalNome').innerText = produtoAtual.nome;
    document.getElementById('modalImg').src = produtoAtual.img;
    document.getElementById('modalDescCompleta').innerText = produtoAtual.descComp;
    document.getElementById('modalPreco').innerText = `R$ ${produtoAtual.preco.toFixed(2)}`;
    document.getElementById('modal').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

function adicionarAoCarrinho(id) {
    const p = produtos.find(p => p.id === id);
    const item = carrinho.find(i => i.id === id);
    if(item) {
        item.qtd++;
    } else {
        carrinho.push({id:p.id, nome:p.nome, preco:p.preco, qtd:1});
    }
    atualizarCarrinho();
    notificar(`${p.nome} adicionado!`);
}

function removerDoCarrinho(id) {
    const i = carrinho.findIndex(item => item.id === id);
    if(carrinho[i].qtd > 1) {
        carrinho[i].qtd--;
    } else {
        carrinho.splice(i,1);
    }
    atualizarCarrinho();
    notificar('Item removido');
}

function atualizarCarrinho() {
    const totalItens = carrinho.reduce((s,i) => s + i.qtd, 0);
    document.getElementById('cartCount').innerText = totalItens;
    
    const lista = document.getElementById('cartItemsList');
    if(carrinho.length === 0) {
        lista.innerHTML = '<p style="text-align:center; color:gray;">Carrinho vazio</p>';
        document.getElementById('cartTotal').innerText = 'Total: R$ 0,00';
        return;
    }
    
    lista.innerHTML = '';
    let total = 0;
    carrinho.forEach(item => {
        total += item.preco * item.qtd;
        lista.innerHTML += `
            <div class="cart-item">
                <div><strong>${item.nome}</strong><br>R$ ${item.preco.toFixed(2)} x ${item.qtd}</div>
                <button onclick="removerDoCarrinho(${item.id})" style="background:#e63946;border:none;color:#fff;width:28px;height:28px;border-radius:50%;cursor:pointer;">🗑️</button>
            </div>
        `;
    });
    document.getElementById('cartTotal').innerText = `Total: R$ ${total.toFixed(2)}`;
}

function finalizarPedido() {
    if(carrinho.length === 0) return notificar('Carrinho vazio!');
    const total = carrinho.reduce((s,i) => s + (i.preco * i.qtd), 0);
    alert(`PEDIDO FINALIZADO!\nTotal: R$ ${total.toFixed(2)}\nObrigado pela preferência!`);
    carrinho = [];
    atualizarCarrinho();
    fecharCarrinho();
    notificar('Pedido finalizado! 🎉');
}

function abrirCarrinho() {
    document.getElementById('cartSidebar').classList.toggle('open');
}

function fecharCarrinho() {
    document.getElementById('cartSidebar').classList.remove('open');
}

function notificar(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
}

// EVENTOS
document.getElementById('cartFloat').onclick = abrirCarrinho;
document.getElementById('closeCartBtn').onclick = fecharCarrinho;
document.getElementById('openCart').onclick = (e) => { e.preventDefault(); abrirCarrinho(); };
document.getElementById('finalizarPedido').onclick = finalizarPedido;
document.querySelector('.fechar-modal').onclick = fecharModal;
window.onclick = (e) => { if(e.target === document.getElementById('modal')) fecharModal(); };
document.getElementById('modalAddCartBtn').onclick = () => { if(produtoAtual) { adicionarAoCarrinho(produtoAtual.id); fecharModal(); } };

// INICIAR
mostrarCardapio();