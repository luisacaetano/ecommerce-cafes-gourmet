# Café Gourmet - E-commerce Premium

Interface de e-commerce para cafés gourmet desenvolvida com **Tailwind CSS** e design **aconchegante** com tema claro em tons de creme e detalhes âmbar.

---

## Estrutura do Projeto

```
E-COMMERCE PARA CAFÉS GOURMET/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos customizados (modal, toast, animações)
├── js/
│   └── main.js             # Lógica da aplicação (carrinho, modal, notificações)
├── assets/
│   └── images/             # Imagens locais (se necessário)
└── README.md               # Documentação
```

---

## Requisitos 

| Elemento | Implementação |
|----------|---------------|
| **Topo** | Header fixo (`fixed top-0`) com logo SVG e nome "Café Gourmet". Inclui campo de busca no desktop. |
| **Menu Lateral** | Sidebar com categorias e filtros. Em mobile, inicia recolhido (`-translate-x-full`) e abre via botão hambúrguer. |
| **Conteúdo Central** | Grid responsivo com `overflow-y-auto` para scroll independente. Apenas esta área rola. |
| **Cards de Produto** | Cada card contém: imagem, nome, preço, descrição curta, botão "Adicionar ao Carrinho" e link "Ver Detalhes". |
| **Rodapé** | Footer fixo (`fixed bottom-0`) com contador de itens, valor total e botão "Finalizar Compra". |

---

## Responsividade

O layout adapta-se a diferentes tamanhos de tela:

| Breakpoint | Comportamento |
|------------|---------------|
| **Mobile** (< 640px) | Menu lateral oculto, grid de 1 coluna, elementos compactos |
| **Tablet** (640px - 1023px) | Grid de 2 colunas, menu ainda oculto |
| **Desktop** (≥ 1024px) | Menu lateral visível, grid de 3-4 colunas, busca visível |

## Paleta de Cores

O design utiliza uma paleta quente e aconchegante que remete ao café:

### Cores Cream (Fundos)

| Cor | Hex | Uso |
|-----|-----|-----|
| `cream-50` | #FFFDFB | Cards, modais |
| `cream-100` | #FDF8F3 | Background principal |
| `cream-200` | #F9EFE5 | Elementos secundários |
| `cream-300` | #F2E4D5 | Bordas, separadores |

### Cores Coffee (Textos)

| Cor | Hex | Uso |
|-----|-----|-----|
| `coffee-100` | #E8D5C4 | Bordas sutis |
| `coffee-200` | #D4B896 | Elementos desabilitados |
| `coffee-500` | #7D5A3C | Textos secundários |
| `coffee-600` | #5D3D25 | Textos de corpo |
| `coffee-700` | #4A2C17 | Textos importantes |
| `coffee-800` | #3D2415 | Títulos |
| `coffee-900` | #2D1810 | Overlay do modal |

### Cores Amber (Acentos)

| Cor | Hex | Uso |
|-----|-----|-----|
| `amber-500` | #f59e0b | Badges, ícones |
| `amber-600` | #d97706 | Botões principais |
| `amber-700` | #b45309 | Hover de botões |

