// ===========================================
// 1. DADOS DOS PRODUTOS
// ===========================================
const products = [
    {
        id: 1,
        name: "Bourbon Amarelo",
        price: 45.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=600&fit=crop",
        badge: { type: "new", text: "NOVO" },
        intensity: 2,
        description: "Grãos selecionados do Cerrado Mineiro. Notas de caramelo e chocolate.",
        fullDescription: "O Café Bourbon Amarelo é cultivado nas altitudes privilegiadas do Cerrado Mineiro. Apresenta notas de caramelo e chocolate ao leite, com acidez cítrica delicada e corpo médio sedoso.",
        origin: "Cerrado Mineiro, MG",
        roast: "Média",
        weight: "250g",
        notes: "Caramelo, Chocolate, Cítrico"
    },
    {
        id: 2,
        name: "Arábica Premium",
        price: 44.20,
        oldPrice: 52.00,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&h=600&fit=crop",
        badge: { type: "sale", text: "-15%" },
        intensity: 3,
        description: "100% Arábica de altitude. Aroma floral intenso com acidez equilibrada.",
        fullDescription: "Nosso Arábica Premium vem de fazendas acima de 1.200 metros de altitude. Aroma floral intenso, notas de frutas vermelhas e acidez brilhante perfeitamente equilibrada.",
        origin: "Mantiqueira de Minas, MG",
        roast: "Média",
        weight: "250g",
        notes: "Floral, Frutas Vermelhas, Mel"
    },
    {
        id: 3,
        name: "Blend da Casa",
        price: 38.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&h=600&fit=crop",
        badge: { type: "bestseller", text: "BEST SELLER" },
        intensity: 2,
        description: "Nossa receita exclusiva. Combinação perfeita de grãos brasileiros.",
        fullDescription: "O Blend da Casa une grãos de três regiões brasileiras: Sul de Minas, Cerrado e Mogiana. Café versátil com sabor equilibrado.",
        origin: "Blend Brasileiro",
        roast: "Média-Escura",
        weight: "250g",
        notes: "Nozes, Chocolate Amargo, Caramelo"
    },
    {
        id: 4,
        name: "Orgânico Sul de Minas",
        price: 58.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600&fit=crop",
        badge: { type: "organic", text: "ORGÂNICO" },
        intensity: 1,
        description: "Certificado orgânico. Cultivado sem agrotóxicos, sabor natural.",
        fullDescription: "Certificado pelo IBD, nosso Café Orgânico é cultivado em harmonia com a natureza. Sabor puro com notas de frutas amarelas.",
        origin: "Sul de Minas, MG",
        roast: "Média-Clara",
        weight: "250g",
        notes: "Frutas Amarelas, Mel, Floral"
    },
    {
        id: 5,
        name: "Espresso Intenso",
        price: 42.50,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop",
        badge: null,
        intensity: 3,
        description: "Torrefação escura especial. Sabor marcante com crema perfeita.",
        fullDescription: "Desenvolvido para máquinas de espresso. Torra escura que ressalta notas de chocolate amargo e especiarias. Crema densa e persistente.",
        origin: "Blend Premium",
        roast: "Escura",
        weight: "250g",
        notes: "Chocolate Amargo, Especiarias, Tabaco"
    },
    {
        id: 6,
        name: "Descafeinado Premium",
        price: 49.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop",
        badge: { type: "decaf", text: "DESCAF" },
        intensity: 1,
        description: "Todo sabor sem cafeína. Processo natural que preserva qualidade.",
        fullDescription: "Processo Swiss Water remove 99,9% da cafeína sem solventes químicos. Mantém toda a complexidade aromática do grão original.",
        origin: "Mogiana, SP",
        roast: "Média",
        weight: "250g",
        notes: "Amêndoas, Caramelo, Baunilha"
    },
    {
        id: 7,
        name: "Cápsulas Gourmet",
        price: 32.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&h=600&fit=crop",
        badge: { type: "kit", text: "10 UN" },
        intensity: 2,
        description: "Caixa com 10 cápsulas compatíveis. Praticidade com qualidade.",
        fullDescription: "Cápsulas compatíveis com Nespresso® contendo café premium. Hermeticamente seladas para preservar frescor. Alumínio 100% reciclável.",
        origin: "Blend Premium",
        roast: "Média",
        weight: "10 cápsulas (50g)",
        notes: "Equilibrado, Suave, Aromático"
    },
    {
        id: 8,
        name: "Catuaí Vermelho",
        price: 54.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=600&fit=crop",
        badge: null,
        intensity: 2,
        description: "Variedade premiada com notas frutadas e acidez brilhante.",
        fullDescription: "Uma das variedades mais premiadas do Brasil. Grãos colhidos manualmente no pico da maturação. Acidez cítrica vibrante e corpo delicado.",
        origin: "Alta Mogiana, SP",
        roast: "Média-Clara",
        weight: "250g",
        notes: "Frutas Vermelhas, Cítrico, Floral"
    },
    {
        id: 9,
        name: "Moído Tradicional",
        price: 28.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop",
        badge: null,
        intensity: 2,
        description: "Moagem média ideal para coador. Café do dia a dia com qualidade.",
        fullDescription: "Moagem calibrada para coador de pano ou papel. Grãos com pontuação mínima de 80 pontos SCA. Sabor suave com notas de chocolate ao leite.",
        origin: "Sul de Minas, MG",
        roast: "Média",
        weight: "500g",
        notes: "Chocolate ao Leite, Castanhas, Suave"
    },
    {
        id: 10,
        name: "Micro Lote Especial",
        price: 89.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=800&h=600&fit=crop",
        badge: { type: "limited", text: "LIMITADO" },
        intensity: 3,
        description: "Edição limitada de fazenda única. Pontuação 87+ SCA.",
        fullDescription: "Micro lote da Fazenda Santa Inês, apenas 50 sacas/ano. Processado pelo método honey. Pontuação 87,5 SCA. Notas de frutas tropicais e mel.",
        origin: "Carmo de Minas, MG",
        roast: "Média-Clara",
        weight: "250g",
        notes: "Frutas Tropicais, Mel, Especiarias"
    },
    {
        id: 11,
        name: "Cold Brew Pronto",
        price: 18.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=800&h=600&fit=crop",
        badge: { type: "cold", text: "GELADO" },
        intensity: 2,
        description: "Café gelado pronto para beber. Extraído a frio por 12h.",
        fullDescription: "Extração a frio por 12 horas. Bebida suave, naturalmente doce e com baixa acidez. Sem açúcar ou conservantes. Garrafa de 300ml.",
        origin: "Blend Especial",
        roast: "Média",
        weight: "300ml",
        notes: "Chocolate, Suave, Refrescante"
    },
    {
        id: 12,
        name: "Kit Degustação",
        price: 79.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&h=600&fit=crop",
        badge: { type: "kit", text: "KIT" },
        intensity: 2,
        description: "4 variedades em porções de 100g. Ideal para descobrir seu favorito.",
        fullDescription: "4 pacotes de 100g representando diferentes origens e perfis de torra. Acompanha guia de degustação. Presente ideal para amantes de café.",
        origin: "Seleção Especial",
        roast: "Variadas",
        weight: "4x 100g (400g)",
        notes: "Variado"
    }
];

// ===========================================
// 2. ESTADO DA APLICAÇÃO
// ===========================================
const state = {
    cart: [],
    modalQuantity: 1,
    currentProduct: null
};

// ===========================================
// 3. ELEMENTOS DO DOM
// ===========================================
const DOM = {
    sidebar: null,
    overlay: null,
    menuToggle: null,
    cartCount: null,
    cartItems: null,
    cartTotal: null,
    checkoutBtn: null,
    modal: null
};

// ===========================================
// 4. CARRINHO DE COMPRAS
// ===========================================
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = state.cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }

    updateCartUI();
    showToast(`${product.name} adicionado ao carrinho!`);
    closeModal();
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    updateCartUI();

    // Atualiza o modal de checkout se estiver aberto
    if (DOM.modal && DOM.modal.classList.contains('active')) {
        const checkoutContent = DOM.modal.querySelector('.checkout-items');
        if (checkoutContent) {
            if (state.cart.length === 0) {
                closeModal();
            } else {
                openCheckoutModal();
            }
        }
    }
}

function updateCartItemQuantity(productId, delta) {
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
        // Atualiza o modal de checkout
        if (DOM.modal && DOM.modal.classList.contains('active')) {
            openCheckoutModal();
        }
    }
}

function updateCartUI() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (DOM.cartCount) DOM.cartCount.textContent = totalItems;
    if (DOM.cartItems) DOM.cartItems.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`;
    if (DOM.cartTotal) DOM.cartTotal.textContent = formatPrice(totalPrice);
    if (DOM.checkoutBtn) DOM.checkoutBtn.disabled = totalItems === 0;

    localStorage.setItem('cafeGourmetCart', JSON.stringify(state.cart));
}

function loadCart() {
    const saved = localStorage.getItem('cafeGourmetCart');
    if (saved) {
        state.cart = JSON.parse(saved);
        updateCartUI();
    }
}

// ===========================================
// 5. MENU MOBILE
// ===========================================
function toggleMenu() {
    if (DOM.sidebar && DOM.overlay) {
        DOM.sidebar.classList.toggle('-translate-x-full');
        DOM.overlay.classList.toggle('hidden');
    }
}

function closeMenu() {
    if (DOM.sidebar && DOM.overlay) {
        DOM.sidebar.classList.add('-translate-x-full');
        DOM.overlay.classList.add('hidden');
    }
}

// ===========================================
// 6. MODAL DE DETALHES DO PRODUTO
// ===========================================
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    state.currentProduct = product;
    state.modalQuantity = 1;

    const modalHTML = generateProductModalHTML(product);

    if (!DOM.modal) {
        DOM.modal = document.createElement('div');
        DOM.modal.id = 'productModal';
        DOM.modal.className = 'modal-overlay';
        document.body.appendChild(DOM.modal);
    }

    DOM.modal.innerHTML = modalHTML;

    setTimeout(() => {
        DOM.modal.classList.add('active');
        setupProductModalEvents(product);
        document.addEventListener('keydown', handleEscKey);
    }, 10);
}

function generateProductModalHTML(product) {
    const badgeHTML = product.badge
        ? `<span class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${getBadgeClass(product.badge.type)}">${product.badge.text}</span>`
        : '';

    const oldPriceHTML = product.oldPrice
        ? `<span class="line-through text-coffee-400 text-base mr-2">${formatPrice(product.oldPrice)}</span>`
        : '';

    const intensityBars = Array(3).fill(0).map((_, i) =>
        `<span class="w-2 h-5 rounded-full ${i < product.intensity ? 'bg-amber-600' : 'bg-coffee-200'}"></span>`
    ).join('');

    return `
        <div class="modal-content">
            <button onclick="closeModal()" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-cream-200 hover:bg-amber-100 border border-coffee-200 flex items-center justify-center z-10 transition-colors">
                <svg class="w-6 h-6 text-coffee-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>

            <div class="flex flex-col md:flex-row">
                <div class="relative md:w-1/2 bg-cream-200 p-4">
                    <div class="relative overflow-hidden rounded-2xl">
                        <img src="${product.image}" alt="${product.name}" class="w-full h-64 md:h-full object-cover">
                        <div class="absolute inset-0 bg-gradient-to-t from-coffee-900/30 via-transparent to-transparent"></div>
                    </div>
                    ${badgeHTML}
                </div>

                <div class="p-6 md:w-1/2 overflow-y-auto max-h-[60vh] md:max-h-[80vh] custom-scroll bg-cream-50">
                    <h2 class="text-2xl font-bold text-coffee-800 font-display mb-2">${product.name}</h2>
                    <p class="text-2xl font-bold text-amber-600 mb-4">
                        ${oldPriceHTML}
                        ${formatPrice(product.price)}
                    </p>

                    <p class="text-coffee-600 mb-6 leading-relaxed">${product.fullDescription}</p>

                    <div class="grid grid-cols-2 gap-3 mb-6">
                        <div class="bg-cream-100 rounded-xl p-3 border border-coffee-100">
                            <p class="text-[10px] text-amber-700 uppercase tracking-wider mb-1 font-semibold">Origem</p>
                            <p class="text-coffee-700 font-medium text-sm">${product.origin}</p>
                        </div>
                        <div class="bg-cream-100 rounded-xl p-3 border border-coffee-100">
                            <p class="text-[10px] text-amber-700 uppercase tracking-wider mb-1 font-semibold">Torra</p>
                            <p class="text-coffee-700 font-medium text-sm">${product.roast}</p>
                        </div>
                        <div class="bg-cream-100 rounded-xl p-3 border border-coffee-100">
                            <p class="text-[10px] text-amber-700 uppercase tracking-wider mb-1 font-semibold">Peso</p>
                            <p class="text-coffee-700 font-medium text-sm">${product.weight}</p>
                        </div>
                        <div class="bg-cream-100 rounded-xl p-3 border border-coffee-100">
                            <p class="text-[10px] text-amber-700 uppercase tracking-wider mb-1 font-semibold">Intensidade</p>
                            <div class="flex gap-1 mt-1">${intensityBars}</div>
                        </div>
                    </div>

                    <div class="bg-amber-50 rounded-xl p-3 mb-6 border border-amber-200">
                        <p class="text-[10px] text-amber-700 uppercase tracking-wider mb-1 font-semibold">Notas Sensoriais</p>
                        <p class="text-coffee-700 font-medium text-sm">${product.notes}</p>
                    </div>

                    <div class="flex items-center gap-4 mb-6">
                        <span class="text-coffee-600">Quantidade:</span>
                        <div class="flex items-center gap-2">
                            <button id="modalQuantityMinus" class="w-10 h-10 rounded-xl bg-cream-100 hover:bg-amber-100 border border-coffee-200 text-coffee-600 flex items-center justify-center transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
                                </svg>
                            </button>
                            <span id="modalQuantityValue" class="w-12 text-center text-xl font-bold text-coffee-800">${state.modalQuantity}</span>
                            <button id="modalQuantityPlus" class="w-10 h-10 rounded-xl bg-cream-100 hover:bg-amber-100 border border-coffee-200 text-coffee-600 flex items-center justify-center transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                                </svg>
                            </button>
                        </div>
                    </div>

                    <button id="modalAddToCart" class="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-600/20">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                        </svg>
                        Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        </div>
    `;
}

function setupProductModalEvents(product) {
    const closeBtn = DOM.modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    DOM.modal.addEventListener('click', (e) => {
        if (e.target === DOM.modal) closeModal();
    });

    const minusBtn = DOM.modal.querySelector('#modalQuantityMinus');
    const plusBtn = DOM.modal.querySelector('#modalQuantityPlus');

    if (minusBtn) minusBtn.addEventListener('click', () => updateModalQuantity(-1));
    if (plusBtn) plusBtn.addEventListener('click', () => updateModalQuantity(1));

    const addBtn = DOM.modal.querySelector('#modalAddToCart');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            addToCart(product.id, state.modalQuantity);
        });
    }
}

function updateModalQuantity(delta) {
    const newQuantity = state.modalQuantity + delta;
    if (newQuantity < 1) return;

    state.modalQuantity = newQuantity;

    const valueEl = document.getElementById('modalQuantityValue');
    const minusBtn = document.getElementById('modalQuantityMinus');

    if (valueEl) valueEl.textContent = state.modalQuantity;
    if (minusBtn) minusBtn.disabled = state.modalQuantity <= 1;
}

// ===========================================
// 7. MODAL DE CHECKOUT
// ===========================================
function openCheckoutModal() {
    if (state.cart.length === 0) return;

    const modalHTML = generateCheckoutModalHTML();

    if (!DOM.modal) {
        DOM.modal = document.createElement('div');
        DOM.modal.id = 'checkoutModal';
        DOM.modal.className = 'modal-overlay';
        document.body.appendChild(DOM.modal);
    }

    DOM.modal.innerHTML = modalHTML;

    setTimeout(() => {
        DOM.modal.classList.add('active');
        DOM.modal.addEventListener('click', (e) => {
            if (e.target === DOM.modal) closeModal();
        });
        document.addEventListener('keydown', handleEscKey);
    }, 10);
}

function generateCheckoutModalHTML() {
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartItemsHTML = state.cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `
            <div class="flex items-center gap-4 p-4 bg-cream-100 rounded-xl border border-coffee-100">
                <img src="${product.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
                <div class="flex-1">
                    <h4 class="font-semibold text-coffee-800">${item.name}</h4>
                    <p class="text-amber-600 font-bold">${formatPrice(item.price)}</p>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="updateCartItemQuantity(${item.id}, -1)" class="w-8 h-8 rounded-lg bg-cream-200 hover:bg-amber-100 border border-coffee-200 text-coffee-600 flex items-center justify-center transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
                        </svg>
                    </button>
                    <span class="w-8 text-center font-bold text-coffee-800">${item.quantity}</span>
                    <button onclick="updateCartItemQuantity(${item.id}, 1)" class="w-8 h-8 rounded-lg bg-cream-200 hover:bg-amber-100 border border-coffee-200 text-coffee-600 flex items-center justify-center transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                        </svg>
                    </button>
                </div>
                <button onclick="removeFromCart(${item.id})" class="p-2 text-coffee-400 hover:text-red-500 transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                </button>
            </div>
        `;
    }).join('');

    return `
        <div class="modal-content max-w-lg">
            <div class="p-6 bg-cream-50">
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-2xl font-bold text-coffee-800 font-display">Finalizar Compra</h2>
                    <button onclick="closeModal()" class="w-10 h-10 rounded-full bg-cream-200 hover:bg-amber-100 border border-coffee-200 flex items-center justify-center transition-colors">
                        <svg class="w-6 h-6 text-coffee-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>

                <div class="checkout-items space-y-3 mb-6 max-h-64 overflow-y-auto custom-scroll">
                    ${cartItemsHTML}
                </div>

                <div class="border-t border-coffee-200 pt-4 mb-6">
                    <div class="flex justify-between text-coffee-500 mb-2">
                        <span>Subtotal (${totalItems} ${totalItems === 1 ? 'item' : 'itens'})</span>
                        <span class="text-coffee-700">${formatPrice(totalPrice)}</span>
                    </div>
                    <div class="flex justify-between text-coffee-500 mb-2">
                        <span>Frete</span>
                        <span class="text-emerald-600 font-medium">Grátis</span>
                    </div>
                    <div class="flex justify-between text-xl font-bold text-coffee-800 mt-4">
                        <span>Total</span>
                        <span class="text-amber-600">${formatPrice(totalPrice)}</span>
                    </div>
                </div>

                <div class="space-y-3">
                    <button onclick="processCheckout()" class="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-600/20">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                        </svg>
                        Confirmar Pedido
                    </button>
                    <button onclick="closeModal()" class="w-full bg-cream-200 hover:bg-cream-300 border border-coffee-200 text-coffee-700 font-semibold py-3 rounded-xl transition-colors">
                        Continuar Comprando
                    </button>
                </div>
            </div>
        </div>
    `;
}

function processCheckout() {
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Mostra confirmação
    DOM.modal.innerHTML = `
        <div class="modal-content max-w-md">
            <div class="p-8 text-center bg-cream-50">
                <div class="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-600/30">
                    <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                </div>
                <h2 class="text-2xl font-bold text-coffee-800 font-display mb-2">Pedido Confirmado!</h2>
                <p class="text-coffee-600 mb-6">Seu pedido foi realizado com sucesso.</p>
                <div class="bg-amber-50 rounded-xl p-4 mb-6 border border-amber-200">
                    <p class="text-amber-700 text-sm mb-1">Total do pedido</p>
                    <p class="text-2xl font-bold text-amber-600">${formatPrice(totalPrice)}</p>
                </div>
                <p class="text-coffee-500 text-sm mb-6">Você receberá um e-mail com os detalhes do pedido.</p>
                <button onclick="finishCheckout()" class="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-amber-600/20">
                    Fechar
                </button>
            </div>
        </div>
    `;
}

function finishCheckout() {
    state.cart = [];
    updateCartUI();
    closeModal();
    showToast('Obrigado pela sua compra!');
}

// ===========================================
// 8. FUNÇÕES AUXILIARES
// ===========================================
function getBadgeClass(type) {
    const classes = {
        new: 'bg-amber-500 text-white',
        sale: 'bg-rose-500 text-white',
        bestseller: 'bg-amber-600 text-white',
        organic: 'bg-emerald-500 text-white',
        decaf: 'bg-violet-500 text-white',
        limited: 'bg-purple-500 text-white',
        cold: 'bg-cyan-500 text-white',
        kit: 'bg-amber-600 text-white'
    };
    return classes[type] || 'bg-amber-500 text-white';
}

function closeModal() {
    if (DOM.modal) {
        DOM.modal.classList.remove('active');
        document.removeEventListener('keydown', handleEscKey);
        state.currentProduct = null;
        state.modalQuantity = 1;
    }
}

function handleEscKey(e) {
    if (e.key === 'Escape') closeModal();
}

function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
        </svg>
        <span class="text-coffee-700 font-medium">${message}</span>
    `;

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

function formatPrice(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
}

// ===========================================
// 9. INICIALIZAÇÃO
// ===========================================
function init() {
    DOM.sidebar = document.getElementById('sidebar');
    DOM.overlay = document.getElementById('overlay');
    DOM.menuToggle = document.getElementById('menuToggle');
    DOM.cartCount = document.getElementById('cartCount');
    DOM.cartItems = document.getElementById('cartItems');
    DOM.cartTotal = document.getElementById('cartTotal');
    DOM.checkoutBtn = document.getElementById('checkoutBtn');

    if (DOM.menuToggle) DOM.menuToggle.addEventListener('click', toggleMenu);
    if (DOM.overlay) DOM.overlay.addEventListener('click', closeMenu);

    loadCart();
    console.log('Café Gourmet - E-commerce inicializado!');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Exporta funções para uso global
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.openProductModal = openProductModal;
window.openCheckoutModal = openCheckoutModal;
window.processCheckout = processCheckout;
window.finishCheckout = finishCheckout;
window.closeModal = closeModal;
