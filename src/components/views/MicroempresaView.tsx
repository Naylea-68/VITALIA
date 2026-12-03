import { useState } from "react";

const RECETAS = [
{ id: 1, nombre: "Galletas saludables de avena y plátano", tipo: "snack", precio: 10, img: "🍪", desc: "Minguita feliz · Paquete (2 pzas) · 25 min" },
  { id: 2, nombre: "Jugo natural de naranja y zanahoria", tipo: "bebida", precio: 18, img: "🥕", desc: "Nutri sorbo · 12 oz · 10 min" },
  { id: 3, nombre: "Jugo de piña con limón", tipo: "bebida", precio: 15, img: "🍍", desc: "Nutri sorbo · 12 oz · 5 min" },
  { id: 4, nombre: "Licuado de fresa", tipo: "bebida", precio: 25, img: "🍓", desc: "Nutri sorbo · 12 oz · 5 min" },
  { id: 5, nombre: "Licuado de plátano", tipo: "bebida", precio: 15, img: "🍌", desc: "Nutri sorbo · 12 oz · 4 min" },
  { id: 6, nombre: "Sándwich de pollo con aderezo fit de yogur", tipo: "sandwich", precio: 20, img: "🥪", desc: "Prototipo VITALIA · 20 min" },
];

const OPCIONES: any = {
  bebida: { base: ["Agua", "Leche light"], fruta: ["Fresa", "Plátano", "Piña", "Naranja"], extra: ["Sin azúcar", "Miel", "Hielo extra"] },
  snack: { base: ["Avena", "Plátano"], sabor: ["Canela", "Chocolate", "Miel"], tamano: ["Paquete 2 pzas", "Paquete 4 pzas"] },
  sandwich: { pan: ["Pan integral", "Pan blanco"], proteina: ["Pollo", "Sin pollo"], aderezo: ["Yogur fit", "Sin aderezo"], extra: ["Lechuga", "Tomate"] },
};

export default function MicroempresaView() {
  const [tipo, setTipo] = useState("bebida");
  const [seleccion, setSeleccion] = useState<any>({});
  const [pedido, setPedido] = useState("");

  return (
    <div className="p-4 bg-[#D6F2DF] min-h-screen">
      <div className="bg-white rounded-2xl p-4 shadow">
        <h1 className="text-2xl font-bold text-[#2E9E5B]">Microempresa 3-F</h1>
        <p>Somos el grupo 3-F. Recetas saludables, ricas y económicas.</p>
        <p className="text-sm"><b>Misión:</b> Alimentar sano y rico.</p>
      </div>

      <h2 className="text-xl font-bold mt-6">Recetas existentes</h2>
      {RECETAS.map((r) => (
        <div key={r.id} className="bg-white rounded-2xl p-3 mt-2 flex justify-between items-center">
          <div><p>{r.img} {r.nombre} - ${r.precio}</p><p className="text-sm">{r.desc}</p></div>
          <button onClick={() => setPedido(`Pediste: ${r.nombre}`)} className="bg-[#2E9E5B] text-white px-3 py-2 rounded-full">Pedir</button>
        </div>
      ))}

      <h2 className="text-xl font-bold mt-6">Crea tu receta</h2>
      <div className="flex gap-2 mt-2">
        {["bebida", "snack", "sandwich"].map((t) => (
          <button key={t} onClick={() => { setTipo(t); setSeleccion({}); }} className={`px-4 py-2 rounded-full ${tipo === t ? "bg-[#2E9E5B] text-white" : "bg-white"}`}>{t}</button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-4 mt-3">
        {Object.keys(OPCIONES[tipo]).map((cat) => (
          <div key={cat} className="mb-3">
            <p className="font-bold capitalize">{cat}:</p>
            <div className="flex flex-wrap gap-2">
              {OPCIONES[tipo][cat].map((op: string) => (
                <button key={op} onClick={() => setSeleccion({ ...seleccion, [cat]: op })} className={`px-3 py-1 rounded-full border ${seleccion[cat] === op ? "bg-[#FFD93D]" : "bg-gray-100"}`}>{op}</button>
              ))}
            </div>
          </div>
        ))}
        <button onClick={() => setPedido(`Tu receta de ${tipo} lleva: ${Object.values(seleccion).join(", ")}`)} className="bg-[#2E9E5B] text-white w-full py-2 rounded-full">Pedir mi receta</button>
      </div>

      {pedido && <p className="bg-[#FFD93D] p-3 rounded-2xl mt-4 text-center font-bold">{pedido}</p>}
    </div>
  );
}