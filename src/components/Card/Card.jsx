export default function Card({ titulo, descricao, children }) {
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-taverna-600 bg-taverna-700 p-5 shadow-lg transition-colors hover:border-ouro-500">
      <h3 className="font-titulo text-2xl text-ouro-400">{titulo}</h3>
      <p className="text-pergaminho/80">{descricao}</p>
      {children}
    </article>
  )
}
