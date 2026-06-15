import type {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from 'react-hook-form'

type FormInputProps<TFormValues extends FieldValues> = {
  label: string
  name: Path<TFormValues>
  type?: 'text' | 'email' | 'password'
  placeholder: string
  register: UseFormRegister<TFormValues>
  rules?: RegisterOptions<TFormValues, Path<TFormValues>>
  error?: string
}

export default function FormInput<TFormValues extends FieldValues>({
  label,
  name,
  type = 'text',
  placeholder,
  register,
  rules,
  error,
}: FormInputProps<TFormValues>) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold tracking-wide text-stone-200">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name, rules)}
        className={`w-full rounded-xl border bg-black/35 px-4 py-3 text-stone-100 placeholder:text-stone-500 transition focus:outline-none focus:ring-2 focus:ring-white/45 ${
          error
            ? 'border-rose-400/80 focus:border-rose-400'
            : 'border-white/20 focus:border-white/70'
        }`}
      />
      {error ? <span className="text-sm font-medium text-rose-300">{error}</span> : null}
    </label>
  )
}
