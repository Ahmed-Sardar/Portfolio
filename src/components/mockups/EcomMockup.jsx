const products = [
  { name: "Studio Headphones", price: "₹4,299", grad: "linear-gradient(135deg,rgba(56,189,248,0.35),rgba(106,159,224,0.50))",  badge: "New"  },
  { name: "Linen Tote Bag",    price: "₹1,199", grad: "linear-gradient(135deg,rgba(244,114,182,0.35),rgba(233,139,171,0.45))", badge: null  },
  { name: "Ceramic Kettle",    price: "₹2,450", grad: "linear-gradient(135deg,rgba(253,186,154,0.35),rgba(236,181,134,0.45))", badge: "-20%"},
  { name: "Desk Plant Set",    price: "₹899",   grad: "linear-gradient(135deg,rgba(94,234,212,0.35),rgba(126,220,208,0.45))",  badge: null  },
];

export default function EcomMockup() {
  return (
    <div
      className="overflow-hidden rounded-2xl shadow-glass-lg"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.10)", backdropFilter: "blur(16px)" }}
    >
      {/* Chrome */}
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-blush/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-peach/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
        <span className="ml-3 text-[11px] font-semibold text-inkdim">shop / products</span>
        <span className="ml-auto rounded-full bg-blush/15 border border-blush/25 px-2.5 py-1 text-[9px] font-bold text-blush">
          Cart · 3
        </span>
      </div>

      <div className="flex">
        <div className="min-w-0 flex-1 p-3.5">
          {/* Filter tabs */}
          <div className="flex gap-2">
            {["All", "Audio", "Home", "New"].map((f, i) => (
              <span
                key={f}
                className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                  i === 0
                    ? "text-canvas"
                    : "text-inkdim"
                }`}
                style={i === 0
                  ? { background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }
                  : { background: "rgba(255,255,255,0.06)" }
                }
              >
                {f}
              </span>
            ))}
          </div>

          {/* Product grid */}
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {products.map((p) => (
              <div
                key={p.name}
                className="overflow-hidden rounded-xl"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div className="relative h-16" style={{ background: p.grad }}>
                  {p.badge && (
                    <span
                      className="absolute left-1.5 top-1.5 rounded-full px-1.5 py-0.5 text-[8px] font-bold text-ink"
                      style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(8px)" }}
                    >
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="px-2 py-1.5">
                  <p className="truncate text-[10px] font-bold text-ink">{p.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-inksub">{p.price}</span>
                    <span
                      className="grid h-4 w-4 place-items-center rounded-full text-[8px] font-black text-white"
                      style={{ background: "#38BDF8" }}
                    >
                      +
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart panel */}
        <div
          className="hidden w-32 shrink-0 p-3 sm:block"
          style={{ borderLeft: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}
        >
          <p className="text-[9px] font-bold uppercase tracking-wider text-inkdim">Your Cart</p>
          {["Studio Headphones", "Ceramic Kettle"].map((c) => (
            <div key={c} className="mt-2 flex items-center gap-1.5">
              <span className="h-6 w-6 rounded-md" style={{ background: "rgba(56,189,248,0.20)" }} />
              <span className="truncate text-[8.5px] font-semibold text-inksub">{c}</span>
            </div>
          ))}
          <div
            className="mt-2.5 pt-2"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="flex justify-between text-[9px] font-bold text-inkdim">
              <span>Total</span>
              <span className="text-sky">₹6,749</span>
            </div>
            <div
              className="mt-1.5 rounded-lg py-1.5 text-center text-[9px] font-bold text-white"
              style={{ background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }}
            >
              Checkout →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
