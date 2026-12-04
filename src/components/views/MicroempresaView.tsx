import { useState } from "react";

const RECETAS = [
  { id: 1, nombre: "Galletas saludables de avena y plátano", piezas: “ 3 piezas, tipo: "snack", precio: 18, img: "🍪", desc: "Muy ricas y saludables, sin azúcar refinada." },
  { id: 2, nombre: "Jugo natural de naranja y zanahoria", tipo: "bebida", precio: 20, img: "🥕", desc: "Natural y con mucha vitamina C." },
  { id: 3, nombre: "Jugo de piña con limón", tipo: "bebida", precio: 15, img: "🍍", desc: "Refrescante y perfecto para el calor." },
  { id: 4, nombre: "Licuado de fresa", tipo: "bebida", precio: 25, img: "🍓", desc: "Nutri sorbo - 12 oz, cremoso y dulce." },
  { id: 5, nombre: "Licuado de plátano", tipo: "bebida", precio: 20, img: "🍌", desc: "Nutri sorbo - 12 oz, con mucha energía." },
  { id: 6, nombre: "Sándwich de pollo con aderezo fit de yogurt", tipo: "sandwich", precio: 28, img: "🥪", desc: "Llenador, rico y saludable." },
];

const OPCIONES: any = {
  // VITALIA-REC-01
  "Galletas saludables de avena y plátano": {
    ingredientes: ["Plátano maduro", "Avena", "Canela", "Miel", "Pasas", "Chispas de chocolate amargo"],
    tamano: ["Paquete 2 pzas", "Paquete 4 pzas"],
    extras: [
      { nombre: "Extra chispas de chocolate amargo", precio: 5 },
      { nombre: "Extra pasas", precio: 5 },
      { nombre: "Extra miel", precio: 5 },
    ]
  },
  // VITALIA-REC-02
  "Jugo natural de naranja y zanahoria": {
    ingredientes: ["Naranja", "Zanahoria", "Agua", "Hielo"],
    extras: [
      { nombre: "Extra naranja", precio: 5 },
      { nombre: "Extra zanahoria", precio: 5 },
    ]
  },
  // VITALIA-REC-03
  "Jugo de piña con limón": {
    ingredientes: ["Piña", "Jugo de limón", "Agua", "Hielo"],
    extras: [
      { nombre: "Extra piña", precio: 5 },
      { nombre: "Extra limón", precio: 5 },
    ]
  },
  // VITALIA-REC-04
  "Licuado de fresa": {
    base: ["Agua", "Leche entera", "Leche deslactosada", "Leche light"],
    ingredientes: ["Fresa", "Leche", "Avena", "Miel"],
    extras: [
      { nombre: "Extra fresa", precio: 5 },
      { nombre: "Extra miel", precio: 5 },
      { nombre: "Extra avena", precio: 5 },
      { nombre: "Agregar plátano (Plátano + Fresa)", precio: 5 },
    ]
  },
  // VITALIA-REC-05
  "Licuado de plátano": {
    base: ["Agua", "Leche entera", "Leche deslactosada", "Leche light"],
    ingredientes: ["Plátano", "Leche", "Avena", "Canela", "Hielo"],
    extras: [
      { nombre: "Extra plátano", precio: 5 },
      { nombre: "Extra miel", precio: 5 },
      { nombre: "Agregar fresa (Plátano + Fresa)", precio: 5 },
    ]
  },
  // VITALIA-REC-06
  "Sándwich de pollo con aderezo fit de yogur": {
    pan: ["Pan integral", "Pan blanco"],
    ingredientes: ["Pollo", "Lechuga", "Jitomate", "Cebolla morada", "Aguacate", "Queso panela / Oaxaca light", "Aderezo fit de yogur"],
    extras: [
      { nombre: "Extra pollo", precio: 10 },
      { nombre: "Extra aguacate", precio: 5 },
      { nombre: "Extra queso", precio: 5 },
      { nombre: "Extra jitomate / lechuga / cebolla", precio: 5 },
    ]
  }
};
};

export default function MicroempresaView() {
  const [tipo, setTipo] = useState("todos");
  const [seleccion, setSeleccion] = useState<any>({});
  const [pedido, setPedido] = useState<any[]>([]);
  const [nombre, setNombre] = useState("");
  const [grado, setGrado] = useState("3°");
  const [seccion, setSeccion] = useState("F");
  const [mensaje, setMensaje] = useState("");

  const filtradas = tipo === "todos" ? RECETAS : RECETAS.filter((r) => r.tipo === tipo);
  const total = pedido.reduce((s, p) => s + p.precio * p.cantidad, 0);

  // Elegir 1 sola opción (base, pan, tamaño)
const elegirOpcion = (recetaId: number, grupo: string, valor: string) => {
  setSeleccion((prev: any) => ({ ...prev, [recetaId]: { ...prev[recetaId], [grupo]: valor } }));
};

// Palomear / despalomear ingredientes Sí / No
const toggleIngrediente = (recetaId: number, ingrediente: string) => {
  setSeleccion((prev: any) => {
    const actual = prev[recetaId]?.ingredientes || [];
    const nuevo = actual.includes(ingrediente)
      ? actual.filter((x: string) => x !== ingrediente)
      : [...actual, ingrediente];
    return { ...prev, [recetaId]: { ...prev[recetaId], ingredientes: nuevo } };
  });
};

// Palomear / despalomear extras con precio
const toggleExtra = (recetaId: number, extra: any) => {
  setSeleccion((prev: any) => {
    const actual = prev[recetaId]?.extras || [];
    const existe = actual.find((x: any) => x.nombre === extra.nombre);
    const nuevo = existe
      ? actual.filter((x: any) => x.nombre !== extra.nombre)
      : [...actual, extra];
    return { ...prev, [recetaId]: { ...prev[recetaId], extras: nuevo } };
  });
};

const agregar = (receta: any) => {
  const sel = seleccion[receta.id] || {};
  const ingredientesFinal = sel.ingredientes || OPCIONES[receta.nombre]?.ingredientes || [];
  const extrasFinal = sel.extras || [];
  const precioExtras = extrasFinal.reduce((s: number, e: any) => s + e.precio, 0);
  const base = sel.base ? `Base: ${sel.base} | ` : "";
  const pan = sel.pan ? `Pan: ${sel.pan} | ` : "";
  const tamano = sel.tamano ? `Tamaño: ${sel.tamano} | ` : "";
  const textoOpciones = `${base}${pan}${tamano}Lleva: ${ingredientesFinal.join(", ")}${extrasFinal.length ? ` | Extras: ${extrasFinal.map((e: any) => `${e.nombre} $${e.precio}`).join(", ")}` : ""}`;
  
  setPedido([...pedido, { ...receta, cantidad: 1, opciones: textoOpciones, precioFinal: receta.precio + precioExtras }]);
  setMensaje(`¡Agregaste ${receta.nombre}! Ya llevas ${pedido.length + 1} producto(s).`);
};

const cambiarCantidad = (index: number, cambio: number) => {
  const nuevo = [...pedido];
  nuevo[index].cantidad = Math.max(1, nuevo[index].cantidad + cambio);
  setPedido(nuevo);
};

const confirmar = () => {
  if (!nombre || !grado || !seccion) return setMensaje("⚠️ Escribe tu nombre, grado y sección");
  if (pedido.length === 0) return setMensaje("⚠️ Agrega al menos un producto.");
  const total = pedido.reduce((s, p: any) => s + (p.precioFinal || p.precio) * p.cantidad, 0);
  const detalle = pedido.map((p: any) => `- ${p.nombre} x${p.cantidad} | ${p.opciones} | $${(p.precioFinal || p.precio) * p.cantidad}`).join("\n");
  const cuerpo = `NUEVO PEDIDO VITALIA\n\nNombre: ${nombre}\nGrado: ${grado} ${seccion}\n\n${detalle}\n\nTotal: $${total}`;
  
  // Pon aquí los 3 correos reales, separados por coma
  const correos ="nancymirandalucero@gmail.com,nayleasegovia@icloud.com,Me356lissa@gmail.com";
  window.location.href = `mailto:${correos}?subject=Pedido Vitalia - ${nombre} ${grado} ${seccion}&body=${encodeURIComponent(cuerpo)}`;
  setMensaje(`✅ ¡Gracias ${nombre}! Tu pedido es de $${total}. ¡Te esperamos!`);
};

  return (
    <div className="p-4 bg-[#FDF2DF] min-h-screen">
      {/* ENCABEZADO AMARILLO / MOSTAZA */}
      <div className="bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600 rounded-3xl p-5 shadow text-yellow-950">
        <h1 className="text-2xl font-black">Microempresa 3-F</h1>
        <p className="text-sm font-medium">Somos el grupo 3-F. Recetas saludables, ricas y económicas.</p>
        <p className="text-sm mt-1"><b>Misión:</b> Alimentar sano y rico.</p>
        <p className="text-sm"><b>Visión:</b> Que todos en la escuela coman rico y saludable.</p>
      </div>

      {/* DATOS */}
      <div className="bg-white border-2 border-amber-300 rounded-3xl p-4 mt-4">
        <h3 className="font-black text-amber-900">1. Tus datos para el pedido</h3>
        <div className="grid grid-cols-3 gap-2 mt-2">
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" className="border border-amber-300 rounded-xl px-3 py-2 text-sm" />
          <select value={grado} onChange={(e) => setGrado(e.target.value)} className="border border-amber-300 rounded-xl px-3 py-2 text-sm">
            <option>1°</option><option>2°</option><option>3°</option>
          </select>
          <select value={seccion} onChange={(e) => setSeccion(e.target.value)} className="border border-amber-300 rounded-xl px-3 py-2 text-sm">
            <option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option>
          </select>
        </div>
      </div>

      {/* FILTROS */}
      <div className="flex gap-2 mt-4">
        {["todos", "bebida", "snack", "sandwich"].map((t) => (
          <button key={t} onClick={() => setTipo(t)} className={`px-4 py-2 rounded-full text-sm font-bold ${tipo === t ? "bg-amber-500 text-white" : "bg-white border border-amber-300"}`}>
            {t === "todos" ? "Todos" : t}
          </button>
        ))}
      </div>

      {/* RECETAS */}
      <h2 className="text-xl font-black mt-4 text-amber-900">Recetas existentes</h2>
      <div className="grid gap-4 mt-2">
        {filtradas.map((r) => (
          <div key={r.id} className="bg-white border-2 border-yellow-300 rounded-3xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <p className="font-bold">{r.img} {r.nombre}</p>
              <span className="bg-yellow-400 font-black px-3 py-1 rounded-full">${r.precio}</span>
            </div>
            <p className="text-sm text-slate-600 mt-1">{r.desc}</p>

            {/* ENCUESTA DE INGREDIENTES */}
            <p className="text-xs font-bold mt-3 text-amber-900">¿Qué quieres que lleve tu producto? Elige:</p>
            {OPCIONES[r.tipo] && Object.keys(OPCIONES[r.tipo]).map((grupo) => (
              <div key={grupo} className="mt-2">
                <p className="text-xs font-bold capitalize">{grupo}:</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {OPCIONES[r.tipo][grupo].map((op: string) => {
                    const activo = seleccion[r.id]?.[grupo] === op;
                    return (
                      <button key={op} onClick={() => elegirOpcion(r.id, grupo, op)} className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border ${activo ? "bg-amber-400 border-amber-500" : "bg-amber-50 border-amber-200"}`}>
                        {activo ? "✓ " : "+ "}{op}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <button onClick={() => agregar(r)} className="w-full mt-4 bg-yellow-500 hover:bg-yellow-400 text-yellow-950 font-black py-2.5 rounded-xl">
              Agregar al pedido +
            </button>
          </div>
        ))}
      </div>

      {/* CUENTA */}
      <div className="bg-yellow-950 text-yellow-50 rounded-3xl p-4 mt-5">
        <h3 className="font-black text-lg">Tu cuenta 🧾</h3>
        {pedido.length === 0 ? <p className="text-sm text-yellow-200 mt-1">Aún no agregas productos.</p> : (
          <div className="space-y-2 mt-3">
            {pedido.map((p, i) => (
              <div key={i} className="flex justify-between bg-yellow-900/60 rounded-xl px-3 py-2 text-sm">
                <div>
                  <p className="font-bold">{p.nombre}</p>
                  <p className="text-xs text-yellow-200">{p.opciones || "Sin personalizar"}</p>
                  <div className="flex gap-2 mt-1">
                    <button onClick={() => cambiarCantidad(i, -1)} className="bg-white text-black w-6 h-6 rounded-full font-bold">-</button>
                    <span>{p.cantidad}</span>
                    <button onClick={() => cambiarCantidad(i, 1)} className="bg-white text-black w-6 h-6 rounded-full font-bold">+</button>
                  </div>
                </div>
                <p className="font-bold">${p.precio * p.cantidad}</p>
              </div>
            ))}
            <div className="flex justify-between font-black text-lg pt-2 border-t border-yellow-800"><span>Total:</span><span>${total}</span></div>
            <p className="text-xs text-yellow-200">Pedido de: {nombre || "___"} • {grado} {seccion}</p>
            <button onClick={confirmar} className="w-full bg-yellow-400 text-yellow-950 font-black py-3 rounded-xl">Confirmar mi pedido</button>
          </div>
        )}
        {mensaje && <div className="bg-yellow-400 text-yellow-950 font-bold text-sm rounded-xl px-3 py-2.5 mt-3">{mensaje}</div>}
      </div>
    </div>
  );
}