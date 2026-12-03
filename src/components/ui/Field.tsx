import { useId } from 'react'
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { cn } from '../../lib/utils'

interface SharedFieldProps {
  label: string
  error?: string
  hint?: string
  optional?: boolean
  className?: string
}

function FieldShell({
  label,
  error,
  hint,
  optional,
  htmlFor,
  hintId,
  errorId,
  className,
  children,
}: SharedFieldProps & {
  htmlFor: string
  hintId: string
  errorId: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-muted">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={errorId} className="field-msg" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

type InputProps = SharedFieldProps & InputHTMLAttributes<HTMLInputElement>

export function Input({
  label,
  error,
  hint,
  optional,
  className,
  id,
  ...props
}: InputProps) {
  const generated = useId()
  const fieldId = id ?? generated
  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`
  return (
    <FieldShell
      label={label}
      error={error}
      hint={hint}
      optional={optional}
      htmlFor={fieldId}
      hintId={hintId}
      errorId={errorId}
      className={className}
    >
      <input
        id={fieldId}
        className={cn('field', error && 'field-error')}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        {...props}
      />
    </FieldShell>
  )
}

type TextareaProps = SharedFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>

export function Textarea({
  label,
  error,
  hint,
  optional,
  className,
  id,
  ...props
}: TextareaProps) {
  const generated = useId()
  const fieldId = id ?? generated
  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`
  return (
    <FieldShell
      label={label}
      error={error}
      hint={hint}
      optional={optional}
      htmlFor={fieldId}
      hintId={hintId}
      errorId={errorId}
      className={className}
    >
      <textarea
        id={fieldId}
        className={cn('field min-h-[104px] resize-y', error && 'field-error')}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        {...props}
      />
    </FieldShell>
  )
}

type SelectProps = SharedFieldProps & SelectHTMLAttributes<HTMLSelectElement>

export function Select({
  label,
  error,
  hint,
  optional,
  className,
  id,
  children,
  ...props
}: SelectProps) {
  const generated = useId()
  const fieldId = id ?? generated
  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`
  return (
    <FieldShell
      label={label}
      error={error}
      hint={hint}
      optional={optional}
      htmlFor={fieldId}
      hintId={hintId}
      errorId={errorId}
      className={className}
    >
      <select
        id={fieldId}
        className={cn('field pr-9', error && 'field-error')}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  )
}
