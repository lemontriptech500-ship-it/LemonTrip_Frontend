'use client'

import React, { useId } from 'react'
import { cn } from '@/lib/utils'
import type { InputSize } from '@/types'

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  helperText?: string
  error?: string
  size?: InputSize
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
  optional?: boolean
  className?: string
  wrapperClassName?: string
  theme?: 'default' | 'dark-green'
}

const inputSizeStyles: Record<InputSize, string> = {
  sm: 'h-8  px-3 text-xs',
  md: 'h-11 px-3 text-sm',
  lg: 'h-12 px-4 text-sm',
}

const iconSizeStyles: Record<InputSize, string> = {
  sm: 'h-8  w-8',
  md: 'h-11 w-11',
  lg: 'h-12 w-12',
}

export function Input({
  label,
  helperText,
  error,
  size = 'md',
  leadingIcon,
  trailingIcon,
  optional = false,
  disabled = false,
  className,
  wrapperClassName,
  id: idProp,
  type,
  theme = 'default',
  ...props
}: InputProps) {
  const generatedId = useId()
  const id = idProp ?? generatedId
  const helperId = `${id}-helper`
  const hasError = Boolean(error)
  const isDate = type === 'date' || type === 'month'
  const isDarkGreen = theme === 'dark-green'

  return (
    <div className={cn('flex flex-col gap-1.5', wrapperClassName)}>
      {label && (
        <label
          htmlFor={id}
          className={cn(
            'text-label',
            isDarkGreen ? 'text-[#FFD21A]' : 'text-[var(--color-text-primary)]',
            disabled && 'opacity-50',
          )}
        >
          {label}
          {optional && (
            <span className="ml-1 text-[var(--color-text-muted)] font-normal normal-case tracking-normal">
              (optional)
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {leadingIcon && (
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute left-0 flex items-center justify-center',
              isDarkGreen ? 'text-[#FFD21A]' : 'text-[var(--color-text-muted)]',
              iconSizeStyles[size],
            )}
          >
            {leadingIcon}
          </span>
        )}

        <input
          id={id}
          type={type}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={helperText || error ? helperId : undefined}
          className={cn(
            'w-full rounded-[var(--field-radius,var(--radius-md))] border bg-[var(--color-surface)]',
            isDarkGreen
              ? 'text-[var(--color-primary-dark)] placeholder:text-[var(--color-primary-dark)]/60'
              : 'text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]',
            'transition-all duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0',
            inputSizeStyles[size],
            leadingIcon && 'pl-10',
            trailingIcon && 'pr-10',
            !hasError && [
              'border-[var(--color-border)]',
              'hover:border-[var(--color-border-strong)]',
              'focus-visible:border-[var(--color-accent)] focus-visible:ring-[rgba(17,128,71,0.18)]',
            ],
            hasError && [
              'border-[var(--color-error)]',
              'focus-visible:border-[var(--color-error)] focus-visible:ring-[rgba(192,57,43,0.16)]',
            ],
            disabled && 'cursor-not-allowed opacity-50 bg-[var(--color-surface-secondary)]',
            isDate && 'cursor-pointer',
            className,
          )}
          {...props}
        />

        {trailingIcon && (
          <span
            className={cn(
              'absolute right-0 flex items-center justify-center',
              isDarkGreen ? 'text-[#FFD21A]' : 'text-[var(--color-text-muted)]',
              iconSizeStyles[size],
            )}
          >
            {trailingIcon}
          </span>
        )}
      </div>

      {(helperText || error) && (
        <p
          id={helperId}
          role={hasError ? 'alert' : undefined}
          className={cn(
            'text-caption',
            hasError
              ? 'text-[var(--color-error)]'
              : 'text-[var(--color-text-muted)]',
          )}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  )
}
