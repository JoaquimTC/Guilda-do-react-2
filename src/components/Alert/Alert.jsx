import clsx from 'clsx'

const variants = {
  success: {
    estilo: 'bg-musgo-700/40 text-pergaminho border-musgo-400',
    icone: '✔',
  },
  error: {
    estilo: 'bg-sangue-700/40 text-pergaminho border-sangue-500',
    icone: '✖',
  },
  warning: {
    estilo: 'bg-ouro-600/30 text-pergaminho border-ouro-400',
    icone: '⚠',
  },
}

export default function Alert({ variant = 'success', children }) {
  const { estilo, icone } = variants[variant]

  return (
    <div
      role="alert"
      className={clsx(
        'flex items-start gap-3 rounded-md border-l-4 px-4 py-3 font-medium',
        estilo
      )}
    >
      <span aria-hidden="true">{icone}</span>
      <p>{children}</p>
    </div>
  )
}
