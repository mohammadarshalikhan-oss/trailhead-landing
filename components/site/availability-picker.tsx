'use client'

import { differenceInCalendarDays, format, startOfToday } from 'date-fns'
import { CalendarDays, CheckCircle2, Search } from 'lucide-react'
import { useState } from 'react'
import type { DateRange } from 'react-day-picker'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export function AvailabilityPicker() {
  const [range, setRange] = useState<DateRange | undefined>()
  const [checkedNights, setCheckedNights] = useState<number | null>(null)

  const nights =
    range?.from && range?.to ? differenceInCalendarDays(range.to, range.from) : 0

  const label =
    range?.from && range?.to
      ? `${format(range.from, 'EEE, MMM d')} – ${format(range.to, 'EEE, MMM d')}`
      : range?.from
        ? `${format(range.from, 'EEE, MMM d')} – Pick return`
        : 'Pick-up & return dates'

  return (
    <div className="w-full max-w-xl">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (nights > 0) setCheckedNights(nights)
        }}
        className="flex flex-col gap-2 rounded-2xl border border-forest-foreground/20 bg-forest/70 p-2 backdrop-blur-md sm:flex-row"
      >
        <Popover>
          <PopoverTrigger
            render={
              <button
                type="button"
                className="flex h-12 flex-1 items-center gap-3 rounded-xl px-4 text-left text-forest-foreground outline-none transition-colors hover:bg-forest-foreground/10 focus-visible:ring-3 focus-visible:ring-ring/60"
              />
            }
          >
            <CalendarDays className="size-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs uppercase tracking-wider text-forest-foreground/70">
                Trip dates
              </span>
              <span className="text-sm font-medium">{label}</span>
            </span>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto p-0">
            <Calendar
              mode="range"
              numberOfMonths={2}
              selected={range}
              onSelect={(next) => {
                setRange(next)
                setCheckedNights(null)
              }}
              disabled={{ before: startOfToday() }}
              className="[--cell-size:--spacing(9)]"
            />
          </PopoverContent>
        </Popover>
        <Button
          type="submit"
          size="lg"
          disabled={nights < 1}
          className="h-12 rounded-xl px-6 text-base font-semibold"
        >
          <Search className="size-4" aria-hidden="true" />
          Check availability
        </Button>
      </form>
      <p aria-live="polite" className="mt-3 min-h-6 text-sm text-forest-foreground/85">
        {checkedNights ? (
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
            <span>
              <span className="mr-1.5 rounded bg-primary/20 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-primary">
                Demo
              </span>
              Sample result: {checkedNights} {checkedNights === 1 ? 'night' : 'nights'} selected.
              Live booking isn&apos;t connected yet —{' '}
              <a href="#pricing" className="font-semibold underline underline-offset-4">
                see kits
              </a>
            </span>
          </span>
        ) : (
          'Demo preview — availability shown here is sample data, not live inventory.'
        )}
      </p>
    </div>
  )
}
