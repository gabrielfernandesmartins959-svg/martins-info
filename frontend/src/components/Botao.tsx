import type { ButtonHTMLAttributes } from "react";

type Variante = "primario" | "perigo" | "neutro" | "sucesso";

interface BotaoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
}

const estilos: Record<Variante, string> = {
  primario:
    "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300",
  perigo:
    "bg-red-600 text-white hover:bg-red-700 focus:ring-red-300",
  neutro:
    "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-300",
  sucesso:
    "bg-green-600 text-white hover:bg-green-700 focus:ring-green-300",
};

export default function Botao({
  variante = "primario",
  className = "",
  type = "button",
  children,
  ...props
}: BotaoProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${estilos[variante]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}