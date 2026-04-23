// ui.js
import { products } from './products.js';
import { Cart } from './cart.js';

const cart = new Cart();

function renderProducts() {
  const catalogo = document.getElementById('catalogo');
  catalogo.innerHTML = '';
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'producto';
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="producto-nombre">${product.name}</div>
      <div class="producto-precio">$${product.price.toLocaleString()}</div>
      <button class="agregar-btn">Agregar</button>
    `;
    div.querySelector('button').onclick = () => {
      cart.add(product);
      renderCart();
      openCart();
    };
    catalogo.appendChild(div);
  });
}

function renderCart() {
  const lista = document.getElementById('carrito-lista');
  const total = document.getElementById('carrito-total');
  lista.innerHTML = '';
  cart.items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'carrito-item';
    el.innerHTML = `<span>${item.name} x${item.qty}</span><span>$${(item.price*item.qty).toLocaleString()}</span>`;
    lista.appendChild(el);
  });
  total.innerHTML = 'Total: $' + cart.getTotal().toLocaleString();
}

function openCart() {
  document.getElementById('carrito').classList.add('abierto');
}

function closeCart() {
  document.getElementById('carrito').classList.remove('abierto');
}

function setupUI() {
  document.getElementById('carrito-btn').onclick = openCart;
  document.getElementById('carrito-cerrar').onclick = closeCart;
  document.querySelector('.cta-btn').onclick = openCart;
  renderProducts();
  renderCart();
}

document.addEventListener('DOMContentLoaded', setupUI);
