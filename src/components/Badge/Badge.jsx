import clsx from 'clsx'

const variants = {
  default: 'bg-taverna-600 text-pergaminho',
  info: 'bg-sky-900 text-sky-100',
  gold: 'bg-ouro-500 text-taverna-900',
  success: 'bg-musgo-700 text-pergaminho',
  danger: 'bg-sangue-700 text-pergaminho',
}

export default function Badge({ variant = 'default', children }) {
  return (
    <span
      className={clsx(
        'inline-block rounded-full px-3 py-0.5 text-sm font-medium',
        variants[variant]
      )}
    >
      {children}
    </span>
  )
}
