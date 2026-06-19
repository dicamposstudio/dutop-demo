const WHATSAPP_NUMBER = '5581999999999'; // trocar pelo número oficial da Dutop

const products = [
  {
    name: 'Fritadeira 2 Cubas Premium',
    category: 'Fritadeiras',
    description: 'Fritadeira de 2 cubas para cozinhas comerciais, lanchonetes e restaurantes.',
    image: 'assets/Fritadeira 2 Cubas PREMIUM.jpg',
    badge: 'Pronta entrega'
  },
  {
    name: 'Fogão Elétrico Portátil 2 Bocas Resistência Blindada 220V',
    category: 'Fogões Elétricos',
    description: 'Fogão elétrico portátil com 5 níveis de temperatura e resistência blindada.',
    image: 'assets/Fogão Elétrico Portátil 2 Bocas resistência BLINDADA 220V 1000W 5 Níveis de Temperatura.jpg',
    badge: '220V'
  },
  {
    name: 'Fogão Elétrico Portátil 2 Bocas Chapa Antiaderente 220V',
    category: 'Fogões Elétricos',
    description: 'Modelo portátil com chapa antiaderente e ajuste de temperatura.',
    image: 'assets/Fogão Elétrico Portátil 2 Boca Chapa Antiaderente 220V 1000W 5 Níveis de Temperatura.jpg',
    badge: 'Portátil'
  },
  {
    name: 'Fogão JCN Alta Pressão 2 Bocas Alto',
    category: 'Fogões Industriais',
    description: 'Fogão industrial alto de 2 bocas, indicado para uso profissional.',
    image: 'assets/Fogão JCN alta pressão 2 bocas alto.jpg',
    badge: 'Alta pressão'
  },
  {
    name: 'Fogão JCN Grande Alta Pressão 1 Boca Alto',
    category: 'Fogões Industriais',
    description: 'Fogão industrial alto de 1 boca, ideal para panelas maiores e uso intenso.',
    image: 'assets/Fogão JCN grande alta pressão 1 boca alto.jpg',
    badge: 'Industrial'
  }
];

const grid = document.querySelector('#productGrid');
const select = document.querySelector('#clientProduct');

function whatsappLink(productName) {
  const text = `Olá! Vi no site da Dutop Industrial o produto: ${productName}. Tenho interesse e gostaria de mais informações. Meu bairro é:`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function renderProducts(filter = 'todos') {
  grid.innerHTML = '';
  products
    .filter(p => filter === 'todos' || p.category === filter)
    .forEach(product => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-image"><img src="${product.image}" alt="${product.name}"></div>
        <div class="product-info">
          <span class="product-badge">${product.badge}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <a class="btn product-btn" href="${whatsappLink(product.name)}" target="_blank">Solicitar pelo WhatsApp</a>
        </div>`;
      grid.appendChild(card);
    });
}

function fillSelect() {
  products.forEach(product => {
    const option = document.createElement('option');
    option.value = product.name;
    option.textContent = product.name;
    select.appendChild(option);
  });
}

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    renderProducts(button.dataset.filter);
  });
});

document.querySelector('#orderForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const message = `Olá! Vim pelo site da Dutop Industrial e gostaria de fazer um pedido/orçamento.%0A%0ANome: ${clientName.value}%0AWhatsApp: ${clientPhone.value}%0ABairro/Cidade: ${clientDistrict.value}%0AProduto: ${clientProduct.value}%0AObservação: ${clientNote.value || 'Sem observação'}%0A%0AGostaria de confirmar disponibilidade e entrega.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
});

renderProducts();
fillSelect();
