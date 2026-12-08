import clsx from 'clsx'

const variants = {
  primary:
    'bg-ouro-500 text-taverna-900 hover:bg-ouro-400 focus-visible:ring-ouro-400',
  secondary:
    'bg-taverna-700 text-pergaminho border border-taverna-600 hover:bg-taverna-600 focus-visible:ring-pergaminho',
  danger:
    'bg-sangue-600 text-pergaminho hover:bg-sangue-500 focus-visible:ring-sangue-500',
}

const sizes = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-5 py-2 text-base',
  lg: 'px-7 py-3 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <button
      className={clsx(
        'rounded-md font-bold transition-colors',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-taverna-800',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
