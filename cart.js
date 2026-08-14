// Общий каталог товаров (для добавления в корзину по id с любой страницы)
const ALL_PRODUCTS = [
    {id:1, name:"Сыворотка «В глаза не капать»", price:1290, category:"hair", img:"https://cdn.qwenlm.ai/output/1293ad0a-8c36-4b89-9727-33a53e0a088a/image_gen/fbe052cf-a4ba-4a2e-85ae-2a629685f9fb/1786524338.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiMTI5M2FkMGEtOGMzNi00Yjg5LTk3MjctMzNhNTNlMGEwODhhIiwicmVzb3VyY2VfaWQiOiIxNzg2NTI0MzM4IiwicmVzb3VyY2VfY2hhdF9pZCI6IjA0YjcyMjBjLTBiMmYtNGY2NC05NGU2LTk4ZjZlZDdjYzEzMCJ9.Mj2lxmqWVnD8iuA66G3Lao3Cd_Xe_9D6N76TVdkofXw&x-oss-process=image/resize,m_mfit,w_450,h_450"},
    {id:2, name:"Шампунь «Не мыться»", price:890, category:"hair", img:"https://cdn.qwenlm.ai/output/1293ad0a-8c36-4b89-9727-33a53e0a088a/image_gen/fbe052cf-a4ba-4a2e-85ae-2a629685f9fb/1786524371.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiMTI5M2FkMGEtOGMzNi00Yjg5LTk3MjctMzNhNTNlMGEwODhhIiwicmVzb3VyY2VfaWQiOiIxNzg2NTI0MzcxIiwicmVzb3VyY2VfY2hhdF9pZCI6IjA0YjcyMjBjLTBiMmYtNGY2NC05NGU2LTk4ZjZlZDdjYzEzMCJ9.P0Q_Jfms1OH73_LdY1J9FBFkWBlhqcVAVkjiUCYv1vs&x-oss-process=image/resize,m_mfit,w_450,h_450"},
    {id:3, name:"Добавка «Травы для волос»", price:650, category:"hair", img:"https://cdn.qwenlm.ai/output/1293ad0a-8c36-4b89-9727-33a53e0a088a/image_gen/fbe052cf-a4ba-4a2e-85ae-2a629685f9fb/1786524382.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiMTI5M2FkMGEtOGMzNi00Yjg5LTk3MjctMzNhNTNlMGEwODhhIiwicmVzb3VyY2VfaWQiOiIxNzg2NTI0MzgyIiwicmVzb3VyY2VfY2hhdF9pZCI6IjA0YjcyMjBjLTBiMmYtNGY2NC05NGU2LTk4ZjZlZDdjYzEzMCJ9.T5I3rXvYJ6IZAPMxbMitcAp-xaYvknsSiAX-prOXgkA&x-oss-process=image/resize,m_mfit,w_450,h_450"},
    {id:4, name:"Гель «Полу-лысый стиль»", price:450, category:"half", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvI5tIqfojihS6zGSxFhWWiH1EVIC5kXpOpdpgN15q8A&s=10"},
    {id:5, name:"Крем «Зачем мне волосы»", price:520, category:"half", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiSZ3tl8UAVNwzJy32O4q1I-WVxlSkvzobSea8VHDgcUDsMxffAxLSW8f1&s=10"},
    {id:6, name:"Лосьон «Сияние лысины»", price:780, category:"bald", img:"https://ntdtv.ru/sites/default/files/33_1_35.jpg"},
    {id:7, name:"Бальзам «Прощай, шевелюра»", price:990, category:"bald", img:"https://cdn.qwenlm.ai/output/1293ad0a-8c36-4b89-9727-33a53e0a088a/image_gen/fbe052cf-a4ba-4a2e-85ae-2a629685f9fb/1786524338.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiMTI5M2FkMGEtOGMzNi00Yjg5LTk3MjctMzNhNTNlMGEwODhhIiwicmVzb3VyY2VfaWQiOiIxNzg2NTI0MzM4IiwicmVzb3VyY2VfY2hhdF9pZCI6IjA0YjcyMjBjLTBiMmYtNGY2NC05NGU2LTk4ZjZlZDdjYzEzMCJ9.Mj2lxmqWVnD8iuA66G3Lao3Cd_Xe_9D6N76TVdkofXw&x-oss-process=image/resize,m_mfit,w_450,h_450"},
    {id:8, name:"Маска «Анти-волос»", price:1150, category:"bald", img:"https://cdn.qwenlm.ai/output/1293ad0a-8c36-4b89-9727-33a53e0a088a/image_gen/fbe052cf-a4ba-4a2e-85ae-2a629685f9fb/1786524371.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiMTI5M2FkMGEtOGMzNi00Yjg5LTk3MjctMzNhNTNlMGEwODhhIiwicmVzb3VyY2VfaWQiOiIxNzg2NTI0MzcxIiwicmVzb3VyY2VfY2hhdF9pZCI6IjA0YjcyMjBjLTBiMmYtNGY2NC05NGU2LTk4ZjZlZDdjYzEzMCJ9.P0Q_Jfms1OH73_LdY1J9FBFkWBlhqcVAVkjiUCYv1vs&x-oss-process=image/resize,m_mfit,w_450,h_450"},
    {id:9, name:"Спрей «Сухой блеск»", price:340, category:"half", img:"https://cdn.qwenlm.ai/output/1293ad0a-8c36-4b89-9727-33a53e0a088a/image_gen/fbe052cf-a4ba-4a2e-85ae-2a629685f9fb/1786524382.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiMTI5M2FkMGEtOGMzNi00Yjg5LTk3MjctMzNhNTNlMGEwODhhIiwicmVzb3VyY2VfaWQiOiIxNzg2NTI0MzgyIiwicmVzb3VyY2VfY2hhdF9pZCI6IjA0YjcyMjBjLTBiMmYtNGY2NC05NGU2LTk4ZjZlZDdjYzEzMCJ9.T5I3rXvYJ6IZAPMxbMitcAp-xaYvknsSiAX-prOXgkA&x-oss-process=image/resize,m_mfit,w_450,h_450"},
    {id:10, name:"Тоник «Рост-минус»", price:560, category:"hair", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvI5tIqfojihS6zGSxFhWWiH1EVIC5kXpOpdpgN15q8A&s=10"},
    {id:11, name:"Сыворотка «Лысая уверенность»", price:1490, category:"bald", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiSZ3tl8UAVNwzJy32O4q1I-WVxlSkvzobSea8VHDgcUDsMxffAxLSW8f1&s=10"},
    {id:12, name:"Пена «Объём-обман»", price:720, category:"hair", img:"https://ntdtv.ru/sites/default/files/33_1_35.jpg"},
];

// === Работа с корзиной через localStorage ===
function getCart() {
    try { return JSON.parse(localStorage.getItem('neo_cart')) || []; }
    catch(e) { return []; }
}
function saveCart(items) {
    localStorage.setItem('neo_cart', JSON.stringify(items));
    updateCartBadge();
}
function addToCart(productId) {
    const product = ALL_PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const items = getCart();
    const existing = items.find(i => i.id === productId);
    if (existing) {
        existing.qty++;
    } else {
        items.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty: 1, checked: true });
    }
    saveCart(items);
    // Всплывающее уведомление
    showToast(`«${product.name}» добавлен в карзину!`);
}
function updateCartBadge() {
    const count = getCart().reduce((s,i) => s + i.qty, 0);
    document.querySelectorAll('.cart-count-badge').forEach(b => {
        if (count > 0) { b.textContent = count; b.style.display = 'inline-block'; }
        else { b.style.display = 'none'; }
    });
}

// === Вспомогательные функции для категорий ===
function catLabel(c) {
    return { hair: '👨 Волосатые', half: '👨‍🦲 Полу-лысые', bald: '🧑‍🦲 Лысые' }[c] || '';
}
function catBadge(c) {
    return { hair: 'bg-success', half: 'bg-warning text-dark', bald: 'bg-dark' }[c] || 'bg-secondary';
}

// === Тост-уведомление ===
function showToast(msg) {
    let container = document.getElementById('neo_toast_container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'neo_toast_container';
        container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
    }
    const t = document.createElement('div');
    t.className = 'toast show align-items-center text-bg-success border-0';
    t.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
    container.appendChild(t);
    setTimeout(() => t.remove(), 2500);
    t.querySelector('button').onclick = () => t.remove();
}

// Обновляем бейдж при загрузке
document.addEventListener('DOMContentLoaded', updateCartBadge);