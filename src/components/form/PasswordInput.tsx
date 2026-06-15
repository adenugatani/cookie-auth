import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import type {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from 'react-hook-form'

type PasswordInputProps<TFormValues extends FieldValues> = {
  label: string
  name: Path<TFormValues>
  placeholder: string
  register: UseFormRegister<TFormValues>
  rules?: RegisterOptions<TFormValues, Path<TFormValues>>
  error?: string
}

export default function PasswordInput<TFormValues extends FieldValues>({
  label,
  name,
  placeholder,
  register,
  rules,
  error,
}: PasswordInputProps<TFormValues>) {
  const [visible, setVisible] = useState(false)

  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold tracking-wide text-stone-200">{label}</span>
      <div className="relative">
        <input
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          {...register(name, rules)}
          className={`w-full rounded-xl border bg-black/35 px-4 py-3 pr-12 text-stone-100 placeholder:text-stone-500 transition focus:outline-none focus:ring-2 focus:ring-white/45 ${
            error
              ? 'border-rose-400/80 focus:border-rose-400'
              : 'border-white/20 focus:border-white/70'
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-2 my-auto inline-flex h-8 w-8 items-center justify-center rounded-full text-stone-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error ? <span className="text-sm font-medium text-rose-300">{error}</span> : null}
    </label>
  )
}
