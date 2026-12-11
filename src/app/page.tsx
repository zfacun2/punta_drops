"use client";
import { useState } from "react";
import { TIENDA, PRODUCTOS, Producto } from "@/data/config";

interface ItemCarrito {
  producto: Producto;
  talle: string;
  entrega: string;
  cantidad: number;
}

export default function Home() {
  const [filtro, setFiltro] = useState("TODOS");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [talleCard, setTalleCard] = useState<Record<string, string>>({});
  const [entregaCard, setEntregaCard] = useState<Record<string, string>>({});
  const [cantCard, setCantCard] = useState<Record<string, number>>({});
  const [fotoIndex, setFotoIndex] = useState<Record<string, number>>({});
  const [agregadoId, setAgregadoId] = useState<string | null>(null);
  const [aliasCopiado, setAliasCopiado] = useState(false);
  const [chatAbierto, setChatAbierto] = useState(false);
  const [respuestaIA, setRespuestaIA] = useState("¡Hola! Soy el asistente de PUNTA_DROPS. ¿En qué te ayudo?");

  const productosVisibles = PRODUCTOS.filter((p) => {
    const coincideCat = filtro === "TODOS" || p.categoria === filtro;
    const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCat && coincideBusqueda;
  });

  const agregarAlCarrito = (prod: Producto) => {
    const talle = talleCard[prod.id] || prod.talles[0];
    const entrega = entregaCard[prod.id] || prod.opcionesEntrega[0];
    const cantidad = cantCard[prod.id] || 1;
    setCarrito((prev) => {
      const idx = prev.findIndex((i) => i.producto.id === prod.id && i.talle === talle && i.entrega === entrega);
      if (idx > -1) {
        const copia = [...prev];
        copia[idx].cantidad += cantidad;
        return copia;
      }
      return [...prev, { producto: prod, talle, entrega, cantidad }];
    });
    setAgregadoId(prod.id);
    setTimeout(() => setAgregadoId(null), 1200);
    setCarritoAbierto(true);
  };

  const totalItems = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  const subtotal = carrito.reduce((acc, i) => acc + i.producto.precio * i.cantidad, 0);
  const faltaEnvioGratis = Math.max(0, TIENDA.envioGratisDesde - subtotal);

  const enviarPedidoWhatsApp = () => {
    const lineas = carrito
      .map((i) => `• ${i.cantidad}x ${i.producto.nombre} | Talle: ${i.talle} | ${i.entrega} ($${(i.producto.precio * i.cantidad).toLocaleString("es-AR")})`)
      .join("%0A");
    const texto = `Hola *${TIENDA.nombre}*! Quiero confirmar este pedido:%0A%0A${lineas}%0A%0A*Total:* $${subtotal.toLocaleString("es-AR")}%0A%0A_(Adjunto comprobante de transferencia o coordino entrega)_`;
    window.open("https://wa.me" + TIENDA.whatsapp + "?text=" + texto, "_blank");
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <div className="bg-white text-black text-[11px] font-black tracking-widest text-center py-2 px-4 uppercase">
        {TIENDA.bannerAnuncio}
      </div>
      <header className="sticky top-0 z-30 bg-black/95 backdrop-blur border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button onClick={() => setFiltro("TODOS")} className="text-xl sm:text-2xl font-black tracking-tighter uppercase">{TIENDA.nombre}</button>
          <nav className="flex items-center gap-5 text-xs font-extrabold tracking-widest">
            {["TODOS", "CONJUNTO"].map((cat) => (
              <button key={cat} onClick={() => setFiltro(cat)} className={`uppercase py-1 ${filtro === cat ? "text-white border-b-2 border-white" : "text-neutral-400"}`}>
                {cat === "TODOS" ? "VER TODOS" : "CONJUNTOS"}
              </button>
            ))}
          </nav>
          <button onClick={() => setCarritoAbierto(true)} className="border border-neutral-700 px-3 py-1.5 text-xs font-bold">
            {totalItems} | ${subtotal.toLocaleString("es-AR")}
          </button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productosVisibles.map((prod) => {
            const talleSel = talleCard[prod.id] || prod.talles[0];
            const entregaSel = entregaCard[prod.id] || prod.opcionesEntrega[0];
            const cantSel = cantCard[prod.id] || 1;
            const idxFoto = fotoIndex[prod.id] || 0;
            const descuento = prod.precioAnterior ? Math.round(((prod.precioAnterior - prod.precio) / prod.precioAnterior) * 100) : 0;
            return (
              <article key={prod.id} className="border border-neutral-800 bg-neutral-950 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
                    <img src={prod.imagenes[idxFoto] || prod.imagenes[0]} alt={prod.nombre} className="w-full h-full object-cover" />
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                      {prod.stock === 1 && <span className="bg-red-600 text-white text-[10px] font-black uppercase px-2 py-0.5">¡Última unidad!</span>}
                      {descuento > 0 && <span className="bg-white text-black text-[10px] font-black uppercase px-2 py-0.5">{descuento}% OFF</span>}
                    </div>
                  </div>
                  <div className="grid grid-cols-6 gap-1 p-2 bg-black border-b border-neutral-900">
                    {prod.imagenes.map((img, i) => (
                      <button key={i} type="button" onClick={() => setFotoIndex({ ...fotoIndex, [prod.id]: i })} className={`aspect-square overflow-hidden border ${idxFoto === i ? "border-white" : "border-transparent opacity-50"}`}>
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                  <div className="p-4 space-y-3">
                    <h2 className="font-bold text-sm">{prod.nombre}</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-black">${prod.precio.toLocaleString("es-AR")}</span>
                      {prod.precioAnterior && <span className="text-xs text-neutral-500 line-through">${prod.precioAnterior.toLocaleString("es-AR")}</span>}
                    </div>
                    <div className="flex gap-1.5">
                      {prod.talles.map((t) => (
                        <button key={t} onClick={() => setTalleCard({ ...talleCard, [prod.id]: t })} className={`flex-1 py-1.5 text-xs font-black border ${talleSel === t ? "bg-white text-black border-white" : "border-neutral-800 text-neutral-300"}`}>{t}</button>
                      ))}
                    </div>
                    <select value={entregaSel} onChange={(e) => setEntregaCard({ ...entregaCard, [prod.id]: e.target.value })} className="w-full bg-neutral-900 border border-neutral-800 text-xs p-2 text-white">
                      {prod.opcionesEntrega.map((op) => <option key={op} value={op}>{op}</option>)}
                    </select>
                  </div>
                </div>
                <div className="p-4 pt-0 flex gap-2">
                  <div className="flex items-center border border-neutral-800 bg-neutral-900">
                    <button onClick={() => setCantCard({ ...cantCard, [prod.id]: Math.max(1, cantSel - 1) })} className="px-2.5 py-2 text-xs font-bold">-</button>
                    <span className="px-2 text-xs font-bold">{cantSel}</span>
                    <button onClick={() => setCantCard({ ...cantCard, [prod.id]: Math.min(prod.stock, cantSel + 1) })} className="px-2.5 py-2 text-xs font-bold">+</button>
                  </div>
                  <button onClick={() => agregarAlCarrito(prod)} className="flex-1 bg-white text-black text-xs font-black uppercase py-2.5">
                    {agregadoId === prod.id ? "¡Listo!" : "Agregar al carrito"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <section className="border-t border-neutral-800 bg-neutral-950 py-14 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black uppercase mb-8">Cómo funciona la compra</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TIENDA.pasosCompra.map((paso) => (
              <div key={paso.numero} className="border border-neutral-800 p-6 bg-black">
                <span className="inline-block bg-white text-black font-black text-xs px-2.5 py-1 mb-3">{paso.numero}</span>
                <h3 className="font-bold text-base uppercase mb-1">{paso.titulo}</h3>
                <p className="text-xs text-neutral-400">{paso.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-800 py-14 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black uppercase mb-6">Dónde retirar</h2>
          <div className="divide-y divide-neutral-800 border-y border-neutral-800">
            {TIENDA.puntosRetiro.map((punto, i) => (
              <div key={i} className="py-4 flex justify-between text-sm">
                <span className="font-black text-xs bg-neutral-900 px-2.5 py-1">{punto.fecha}</span>
                <span className="font-bold">{punto.lugar}</span>
                <span className="text-neutral-400 text-xs">{punto.detalle}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-800 bg-neutral-950 py-14 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
          <div>
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">★★★★★ 5.0 / 5.0 en calidad</p>
            <h2 className="text-2xl font-black uppercase mt-1">Clientes que ya tiran facha</h2>
          </div>
          <span className="text-xs text-neutral-400">+{TIENDA.resenas.length} clientes verificados</span>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="carrusel-infinito gap-5 px-4">
            {[...TIENDA.resenas, ...TIENDA.resenas].map((r, i) => (
              <div key={i} className="w-72 sm:w-80 shrink-0 border border-neutral-800 p-5 bg-black space-y-2">
                <div className="text-amber-400 text-xs">{"★".repeat(r.estrellas)}</div>
                <p className="text-xs text-neutral-300 leading-relaxed">"{r.texto}"</p>
                <p className="text-[11px] font-bold text-neutral-500 uppercase">{r.cliente}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-800 py-12 px-4 sm:px-8 text-center space-y-4">
        <h3 className="text-sm font-black uppercase tracking-widest">Redes sociales y contacto directo</h3>
        <p className="text-xs text-neutral-400">Consultas, talles y pedidos: <strong className="text-white">{TIENDA.redes.telefonoVisible}</strong></p>
        <div className="flex flex-wrap justify-center gap-4 text-xs font-bold pt-2">
                    <a
            href={"https://instagram.com" + String.fromCharCode(47) + "punta_drops" + String.fromCharCode(47)}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-neutral-700 hover:border-white px-5 py-2.5 transition"
          >
            📸 Instagram @punta_drops
          </a>
          <button
            onClick={() => window.open("https://wa.me" + String.fromCharCode(47) + "541162745156", "_blank")}
            className="border border-emerald-600 text-emerald-400 hover:bg-emerald-600 hover:text-white px-5 py-2.5 transition"
          >
            💬 WhatsApp (541162745156)
          </button>

        </div>
      </section>
      <div className="fixed bottom-5 right-5 z-40">
        {chatAbierto && (
          <div className="mb-3 w-72 bg-neutral-950 border border-neutral-700 p-4 shadow-2xl space-y-3">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
              <span className="text-xs font-black uppercase">Soporte IA · PUNTA_DROPS</span>
              <button onClick={() => setChatAbierto(false)} className="text-xs text-neutral-400">✕</button>
            </div>
            <p className="text-xs text-neutral-200 bg-neutral-900 p-2.5 border border-neutral-800">{respuestaIA}</p>
            <div className="grid grid-cols-1 gap-1.5 text-[11px]">
              <button onClick={() => setRespuestaIA("Nuestros conjuntos tienen tela pesada de excelente calidad y corte holgado (baggy). El talle L va cómodo de 1.70m a 1.85m.")} className="text-left bg-neutral-900 hover:bg-neutral-800 p-2 border border-neutral-800">
                📏 ¿Cómo son los talles y la calidad?
              </button>
              <button onClick={() => setRespuestaIA("Retiro sin cargo en el Centro de Punta Alta, o envíos a Bahía y todo el país por Correo Argentino / Andreani.")} className="text-left bg-neutral-900 hover:bg-neutral-800 p-2 border border-neutral-800">
                🚚 ¿Hacen envíos o retiros?
              </button>
              <button onClick={() => setRespuestaIA("Aceptamos transferencia a Banco Provincia (alias: bitjoy1) y PayPal.")} className="text-left bg-neutral-900 hover:bg-neutral-800 p-2 border border-neutral-800">
                💳 ¿Cuáles son los medios de pago?
              </button>
            </div>
          </div>
        )}
        <button onClick={() => setChatAbierto(!chatAbierto)} className="bg-white text-black font-black text-xs uppercase px-4 py-3 shadow-lg hover:bg-neutral-200 transition">
          {chatAbierto ? "Cerrar ayuda" : "🤖 Ayuda IA"}
        </button>
      </div>
      <footer className="border-t border-neutral-900 py-8 text-center text-xs text-neutral-500">
        Copyright {TIENDA.nombre} - 2026. Todos los derechos reservados.
      </footer>
      {carritoAbierto && (
        <div className="fixed inset-0 z-50 bg-black/80 flex justify-end">
          <div className="w-full max-w-md bg-neutral-950 border-l border-neutral-800 h-full flex flex-col justify-between p-6">
            <div>
              <div className="flex justify-between border-b border-neutral-800 pb-4">
                <h3 className="font-black uppercase text-sm">Carrito de compras</h3>
                <button onClick={() => setCarritoAbierto(false)} className="text-xs text-neutral-400 font-bold">✕ CERRAR</button>
              </div>
              <div className="mt-4 p-3 bg-neutral-900 border border-neutral-800 text-xs text-center">
                {faltaEnvioGratis === 0 ? <span className="text-emerald-400 font-bold">¡Tenés envío gratis!</span> : <span>Sumá <strong>${faltaEnvioGratis.toLocaleString("es-AR")}</strong> para envío gratis</span>}
              </div>
              <div className="mt-6 space-y-4 max-h-[38vh] overflow-y-auto">
                {carrito.map((item, idx) => (
                  <div key={idx} className="flex justify-between border-b border-neutral-900 pb-3">
                    <div>
                      <p className="font-bold text-sm">{item.producto.nombre}</p>
                      <p className="text-[11px] text-neutral-400">Talle: {item.talle} · Cant: {item.cantidad}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-sm">${(item.producto.precio * item.cantidad).toLocaleString("es-AR")}</p>
                      <button onClick={() => setCarrito(carrito.filter((_, i) => i !== idx))} className="text-[11px] text-red-400">Eliminar</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {carrito.length > 0 && (
              <div className="border-t border-neutral-800 pt-4 space-y-3">
                <div className="bg-neutral-900 border border-neutral-800 p-3 text-[11px] space-y-2 text-neutral-300">
                  <p className="font-bold text-white uppercase">Datos para transferir:</p>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p>🏦 <strong>Alias:</strong> <span className="text-white font-mono">{TIENDA.mediosPago.aliasBanco}</span></p>
                      <p className="text-neutral-400 text-[10px]">{TIENDA.mediosPago.titularBanco}</p>
                    </div>
                    <button type="button" onClick={() => { navigator.clipboard.writeText(TIENDA.mediosPago.aliasBanco); setAliasCopiado(true); setTimeout(() => setAliasCopiado(false), 2000); }} className="bg-emerald-600 text-white font-bold px-2.5 py-1.5 rounded text-[10px]">
                      {aliasCopiado ? "✓ ¡Copiado!" : "Copiar Alias"}
                    </button>
                  </div>
                  <a href={TIENDA.mediosPago.paypal} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-[#0070ba] text-white font-bold py-2 rounded">
                    💳 Pagar con PayPal (unpibesinfuturo)
                  </a>
                </div>

                <div className="flex justify-between text-lg font-black">
                  <span>Total</span>
                  <span>${subtotal.toLocaleString("es-AR")}</span>
                </div>
                <button onClick={enviarPedidoWhatsApp} className="w-full bg-white text-black font-black text-xs uppercase py-3.5">
                  Iniciar compra
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
