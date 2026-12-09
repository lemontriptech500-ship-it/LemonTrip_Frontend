'use client'

import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DatePickerProps {
  label?: string
  value?: string
  onChange?: (date: string) => void
  placeholder?: string
  disabled?: boolean
  required?: boolean
  minDate?: string
  className?: string
  theme?: 'default' | 'dark-green'
  /** Custom content for the trigger. Receives the selected date, or null when empty. */
  renderValue?: (date: Date | null) => React.ReactNode
}

export function DatePicker({
  label,
  value,
  onChange,
  placeholder = 'Select date',
  disabled = false,
  required = false,
  minDate,
  className,
  theme = 'default',
  renderValue,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0 })

  const updatePopupPosition = () => {
    const trigger = triggerRef.current
    if (!trigger) return

    const rect = trigger.getBoundingClientRect()
    const viewport = window.visualViewport
    const viewportTop = viewport?.offsetTop ?? 0
    const viewportLeft = viewport?.offsetLeft ?? 0
    const viewportWidth = viewport?.width ?? window.innerWidth
    const viewportHeight = viewport?.height ?? window.innerHeight
    const popupWidth = Math.min(288, viewportWidth - 24)
    const popupHeight = Math.min(popupRef.current?.offsetHeight || 390, viewportHeight - 24)
    const gap = 8
    const preferredTop = rect.bottom + gap + popupHeight <= viewportTop + viewportHeight - 12
      ? rect.bottom + gap
      : rect.top - popupHeight - gap
    const top = Math.max(viewportTop + 12, Math.min(preferredTop, viewportTop + viewportHeight - popupHeight - 12))
    const left = Math.min(Math.max(viewportLeft + 12, rect.left), viewportLeft + viewportWidth - popupWidth - 12)
    setPopupPosition({ top, left })
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node) && !popupRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const anchorDate = value || minDate
    if (anchorDate) {
      const parsed = parseDate(anchorDate)
      if (!Number.isNaN(parsed.getTime())) {
        setCurrentMonth(new Date(parsed.getFullYear(), parsed.getMonth(), 1))
      }
    }
    updatePopupPosition()
    const handleViewportChange = () => updatePopupPosition()
    window.addEventListener('resize', handleViewportChange)
    window.addEventListener('scroll', handleViewportChange, true)
    window.visualViewport?.addEventListener('resize', handleViewportChange)
    window.visualViewport?.addEventListener('scroll', handleViewportChange)
    return () => {
      window.removeEventListener('resize', handleViewportChange)
      window.removeEventListener('scroll', handleViewportChange, true)
      window.visualViewport?.removeEventListener('resize', handleViewportChange)
      window.visualViewport?.removeEventListener('scroll', handleViewportChange)
    }
  }, [isOpen, minDate, value])

  const formatDate = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }

  const parseDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-').map(Number)
    return new Date(year, month - 1, day)
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    return { daysInMonth, startingDay }
  }

  const handleDateSelect = (day: number) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    const formatted = formatDate(selectedDate)
    onChange?.(formatted)
    setIsOpen(false)
  }

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const isDateDisabled = (day: number) => {
    if (!minDate) return false
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    return date < parseDate(minDate)
  }

  const isDateSelected = (day: number) => {
    if (!value) return false
    const date = parseDate(value)
    return (
      date.getDate() === day &&
      date.getMonth() === currentMonth.getMonth() &&
      date.getFullYear() === currentMonth.getFullYear()
    )
  }

  const isToday = (day: number) => {
    const today = new Date()
    return (
      today.getDate() === day &&
      today.getMonth() === currentMonth.getMonth() &&
      today.getFullYear() === currentMonth.getFullYear()
    )
  }

  const { daysInMonth, startingDay } = getDaysInMonth(currentMonth)
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
  const isDarkGreen = theme === 'dark-green'
  const canSelectToday = !minDate || formatDate(new Date()) >= minDate

  const displayValue = value ? parseDate(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

  return (
    <div ref={containerRef} className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label className={cn('whitespace-nowrap text-label', isDarkGreen ? 'text-[#FFD21A]' : 'text-[var(--color-text-primary)]')}>
          {label}
          {required && <span className="text-[var(--color-error)] ml-0.5">*</span>}
        </label>
      )}

      <div className="relative">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={cn(
            'w-full h-11 px-3 rounded-[var(--radius-md)] border bg-[var(--color-surface)]',
            'min-w-0 text-left text-sm flex items-center gap-2 overflow-hidden',
            'transition-all duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(17,128,71,0.18)] focus-visible:border-[var(--color-accent)]',
            !disabled && 'hover:border-[var(--color-border-strong)] cursor-pointer',
            disabled && 'cursor-not-allowed opacity-50 bg-[var(--color-surface-secondary)]',
            isOpen && 'border-[var(--color-accent)] ring-2 ring-[rgba(17,128,71,0.18)]',
            !displayValue && (isDarkGreen ? 'text-[var(--color-primary-dark)]' : 'text-[var(--color-text-muted)]')
          )}
        >
          <Calendar size={16} className={cn(isDarkGreen ? 'text-[#FFD21A]' : 'text-[var(--color-text-muted)]', 'shrink-0')} />
          <span className={cn('min-w-0 truncate', displayValue ? (isDarkGreen ? 'text-[var(--color-primary-dark)]' : 'text-[var(--color-text-primary)]') : (isDarkGreen ? 'text-[var(--color-primary-dark)]/60' : 'text-[var(--color-text-muted)]'))}>
            {renderValue ? renderValue(value ? parseDate(value) : null) : displayValue || placeholder}
          </span>
        </button>

        {isOpen && createPortal(
          <div
            ref={popupRef}
            role="dialog"
            aria-label="Choose date"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setIsOpen(false)
                triggerRef.current?.focus()
              }
            }}
            className="fixed z-[120] max-h-[calc(100dvh-1.5rem)] w-[min(18rem,calc(100vw-1.5rem))] overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xl animate-fade-in"
            style={{ top: popupPosition.top, left: popupPosition.left, maxWidth: 'calc(100vw - 1.5rem)' }}
          >
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePreviousMonth}
                className="p-1.5 rounded-[var(--radius-sm)] hover:bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </span>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1.5 rounded-[var(--radius-sm)] hover:bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Day Names */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {dayNames.map((day) => (
                <div key={day} className="text-center text-xs font-medium text-[var(--color-text-muted)] py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: startingDay }).map((_, index) => (
                <div key={`empty-${index}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, index) => {
                const day = index + 1
                const disabled = isDateDisabled(day)
                const selected = isDateSelected(day)
                const today = isToday(day)

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => !disabled && handleDateSelect(day)}
                    disabled={disabled}
                    className={cn(
                      'h-8 w-full rounded-[var(--radius-sm)] text-sm font-medium transition-all',
                      'flex items-center justify-center',
                      disabled && 'text-[var(--color-text-muted)]/40 cursor-not-allowed',
                      !disabled && !selected && 'text-[var(--color-text-primary)] hover:bg-[var(--color-primary-soft)]',
                      selected && 'bg-[var(--color-primary)] text-[var(--color-text-primary)]',
                      today && !selected && 'border border-[var(--color-primary)] text-[var(--color-primary)]'
                    )}
                  >
                    {day}
                  </button>
                )
              })}
            </div>

            {/* Today Button */}
            <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
              <button
                type="button"
                onClick={() => {
                  onChange?.(formatDate(new Date()))
                  setIsOpen(false)
                }}
                disabled={!canSelectToday}
                className="w-full rounded-[var(--radius-sm)] py-2 text-sm font-medium text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary-soft)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Today
              </button>
            </div>
          </div>,
          document.body
        )}
      </div>
    </div>
  )
}