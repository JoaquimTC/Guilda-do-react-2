import clsx from 'clsx'

export default function Input({ label, error, id, className, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="font-medium text-pergaminho">
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        className={clsx(
          'rounded-md border bg-taverna-900 px-3 py-2 text-pergaminho',
          'placeholder:text-pergaminho/40 focus:outline-none focus:ring-2',
          error
            ? 'border-sangue-500 focus:ring-sangue-500'
            : 'border-taverna-600 focus:ring-ouro-400',
          className
        )}
        {...props}
      />
      {error && <span className="text-sm text-sangue-500">{error}</span>}
    </div>
  )
}
