import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Caneca Aurora",
    description: "Cerâmica artesanal feita à mão",
    price: 68,
    emoji: "☕",
    color: "bg-[#f3e7d8]",
    category: "CASA & ROTINA",
  },
  {
    id: 2,
    name: "Bolsa Raiz",
    description: "Algodão orgânico, leve e resistente",
    price: 129,
    emoji: "👜",
    color: "bg-[#e6ecdb]",
    category: "ACESSÓRIOS",
  },
  {
    id: 3,
    name: "Vela Brisa",
    description: "Cera vegetal com aroma de capim-limão",
    price: 54,
    emoji: "🕯️",
    color: "bg-[#eee6df]",
    category: "BEM-ESTAR",
  },
  {
    id: 4,
    name: "Caderno Flora",
    description: "Papel reciclado para novas ideias",
    price: 42,
    emoji: "📔",
    color: "bg-[#e5e9f0]",
    category: "PAPELARIA",
  },
];

const formatPrice = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function CounterExercise() {
  const [count, setCount] = useState(0);

  return (
    <section
      aria-labelledby="counter-title"
      className="flex flex-col gap-5 rounded-3xl border border-[#e7e9df] bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div>
        <p className="mb-1 text-[11px] font-bold tracking-[0.18em] text-leaf">
          PARTE 1 · USESTATE
        </p>
        <h2 id="counter-title" className="text-lg font-semibold text-ink">
          Um clique de cada vez
        </h2>
        <p className="mt-1 text-sm text-[#778078]">
          O contador atualiza a tela a cada mudança de estado.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setCount((currentCount) => currentCount - 1)}
          aria-label="Diminuir contador"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e3e7df] text-xl text-ink transition hover:bg-cream"
        >
          −
        </button>
        <output
          aria-live="polite"
          aria-label="Valor do contador"
          className="min-w-10 text-center text-2xl font-semibold tabular-nums text-ink"
        >
          {count}
        </output>
        <button
          type="button"
          onClick={() => setCount((currentCount) => currentCount + 1)}
          aria-label="Aumentar contador"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf text-xl text-white transition hover:bg-[#2b6546]"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => setCount(0)}
          className="ml-1 text-xs font-semibold text-[#778078] underline decoration-[#c7d2c8] underline-offset-4 transition hover:text-ink"
        >
          zerar
        </button>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd, justAdded }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-[#e7e9df] bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div
        className={`relative flex aspect-[1.35/1] items-center justify-center ${product.color}`}
      >
        <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1.5 text-[9px] font-bold tracking-[0.15em] text-ink">
          {product.category}
        </span>
        <span
          aria-hidden="true"
          className="text-[76px] transition duration-300 group-hover:scale-110"
        >
          {product.emoji}
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-white/75 px-3 py-1 text-xs font-medium text-[#68736b]">
          feito com cuidado
        </span>
      </div>
      <div className="p-5">
        <div className="mb-1 flex items-start justify-between gap-3">
          <h3 className="font-semibold text-ink">{product.name}</h3>
          <span className="whitespace-nowrap text-sm font-semibold text-ink">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="mb-5 text-xs leading-5 text-[#778078]">
          {product.description}
        </p>
        <button
          type="button"
          onClick={() => onAdd(product)}
          aria-label={`${justAdded ? "Adicionado" : "Adicionar"} ${product.name} ao carrinho`}
          className={`flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
            justAdded
              ? "bg-[#e4f2e8] text-[#286743]"
              : "bg-ink text-white hover:bg-leaf"
          }`}
        >
          <span aria-hidden="true">{justAdded ? "✓" : "+"}</span>
          {justAdded ? "Adicionado!" : "Adicionar ao carrinho"}
        </button>
      </div>
    </article>
  );
}

function Cart({ cart, onRemove, total, onCheckout, confirmed }) {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <aside
      id="carrinho"
      aria-labelledby="cart-title"
      className="rounded-3xl border border-[#e7e9df] bg-white p-5 shadow-card sm:p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="mb-1 text-[11px] font-bold tracking-[0.18em] text-leaf">
            SEU PEDIDO
          </p>
          <h2 id="cart-title" className="text-xl font-semibold text-ink">
            Carrinho
          </h2>
        </div>
        <span
          aria-label={`${itemCount} ${itemCount === 1 ? "item" : "itens"}`}
          className="flex h-9 min-w-9 items-center justify-center rounded-full bg-[#edf4eb] px-2 text-sm font-semibold text-leaf"
        >
          {itemCount}
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-2xl bg-cream px-4 py-8 text-center">
          <span aria-hidden="true" className="text-3xl">🧺</span>
          <p className="mt-3 text-sm font-medium text-ink">
            Seu carrinho está esperando
          </p>
          <p className="mt-1 text-xs text-[#778078]">
            Adicione algo que você goste.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {cart.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 border-b border-[#edf0e9] pb-4 last:border-0"
            >
              <span
                aria-hidden="true"
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl ${item.color}`}
              >
                {item.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">
                  {item.name}
                </p>
                <p className="mt-1 text-xs text-[#778078]">
                  {item.quantity} × {formatPrice(item.price)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-ink">
                  {formatPrice(item.price * item.quantity)}
                </p>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remover uma unidade de ${item.name}`}
                  className="mt-1 text-xs text-[#899189] underline underline-offset-2 transition hover:text-red-600"
                >
                  remover
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 border-t border-dashed border-[#dce2d9] pt-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#778078]">Total</span>
          <span className="text-xl font-semibold text-ink">
            {formatPrice(total)}
          </span>
        </div>
      </div>

      {confirmed ? (
        <div
          role="status"
          className="mt-5 rounded-2xl border border-[#cce5d2] bg-[#edf7ef] p-4 text-center"
        >
          <p className="font-semibold text-[#286743]">Pedido confirmado! 🎉</p>
          <p className="mt-1 text-xs text-[#557460]">
            Obrigado por escolher a Compra Leve.
          </p>
        </div>
      ) : (
        <CheckoutForm disabled={cart.length === 0} onCheckout={onCheckout} />
      )}
    </aside>
  );
}

function CheckoutForm({ disabled, onCheckout }) {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const hasNameError = submitted && name.trim() === "";

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    if (name.trim() === "") {
      return;
    }

    onCheckout();
  }

  return (
    <form className="mt-5" onSubmit={handleSubmit} noValidate>
      <label
        htmlFor="checkout-name"
        className="mb-2 block text-sm font-medium text-ink"
      >
        Nome para o pedido
      </label>
      <input
        id="checkout-name"
        name="name"
        type="text"
        autoComplete="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={hasNameError}
        aria-describedby={hasNameError ? "name-error" : undefined}
        placeholder="Como podemos te chamar?"
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-[#a0a9a0] transition ${
          hasNameError
            ? "border-red-500 focus:border-red-500"
            : "border-[#dfe5dc] focus:border-leaf"
        }`}
      />
      {hasNameError && (
        <p id="name-error" role="alert" className="mt-2 text-xs text-red-600">
          Por favor, informe seu nome para continuar.
        </p>
      )}
      <button
        type="submit"
        disabled={disabled}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2b6546] disabled:cursor-not-allowed disabled:bg-[#b8c5ba]"
      >
        Finalizar pedido <span aria-hidden="true">→</span>
      </button>
      <p className="mt-3 text-center text-[11px] text-[#929b92]">
        Checkout demonstrativo · sem cobrança
      </p>
    </form>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [addedProductId, setAddedProductId] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  function addToCart(product) {
    setCart((currentCart) => {
      const alreadyInCart = currentCart.some((item) => item.id === product.id);

      if (alreadyInCart) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });

    setConfirmed(false);
    setAddedProductId(product.id);
    window.setTimeout(() => {
      setAddedProductId((currentId) => (currentId === product.id ? null : currentId));
    }, 1400);
  }

  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
    setConfirmed(false);
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-[#e8ebe3] bg-cream/90">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8"
        >
          <a href="#" className="flex items-center gap-2.5" aria-label="Compra Leve, início">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-lg text-white">
              c
            </span>
            <span className="text-lg font-semibold tracking-tight text-ink">
              compra<span className="font-normal text-leaf">leve</span>
            </span>
          </a>
          <a
            href="#carrinho"
            className="flex items-center gap-2 rounded-full border border-[#dfe5dc] bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-leaf"
          >
            <span aria-hidden="true">🛍️</span>
            <span>Carrinho</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#edf4eb] px-1 text-[10px] text-leaf">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        <section className="relative mb-10 overflow-hidden rounded-[2rem] bg-[#e8eee1] px-7 py-9 sm:px-12 sm:py-12">
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-leaf">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf" />
              PEQUENAS ESCOLHAS, GRANDE CARINHO
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Encontre coisas
              <br />
              <span className="font-normal italic text-leaf">que fazem bem.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#68776a] sm:text-base">
              Uma seleção de peças feitas com cuidado, para deixar a rotina mais leve.
            </p>
            <a
              href="#produtos"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf"
            >
              Explorar produtos <span aria-hidden="true">↓</span>
            </a>
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-12 -right-2 hidden text-[220px] opacity-80 sm:block"
          >
            🌿
          </span>
          <span
            aria-hidden="true"
            className="absolute right-16 top-9 hidden rotate-12 text-5xl opacity-70 sm:block"
          >
            ✳
          </span>
        </section>

        <div className="mb-12">
          <CounterExercise />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section id="produtos" aria-labelledby="products-title">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="mb-1 text-[11px] font-bold tracking-[0.18em] text-leaf">
                  ESCOLHAS COM INTENÇÃO
                </p>
                <h2 id="products-title" className="text-2xl font-semibold text-ink">
                  Nossos favoritos
                </h2>
              </div>
              <p className="hidden text-xs text-[#899189] sm:block">
                {products.length} peças especiais
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                  justAdded={addedProductId === product.id}
                />
              ))}
            </div>
          </section>

          <Cart
            cart={cart}
            onRemove={removeFromCart}
            total={total}
            onCheckout={() => setConfirmed(true)}
            confirmed={confirmed}
          />
        </div>

        <footer className="mt-14 border-t border-[#e3e7df] pt-6 text-center text-xs text-[#899189]">
          Compra Leve <span aria-hidden="true">·</span> feito para praticar React com carinho.
        </footer>
      </main>
    </div>
  );
}
