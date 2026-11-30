'use client'

import { useActionState, useEffect, useState } from 'react'
import { createReservation, type ReservationState } from '@/app/actions/reservations'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

const initialState: ReservationState = { success: false, message: '' }

export function ReservationDialog({ kit, variant = 'default' }: { kit: string; variant?: 'default' | 'outline' }) {
  const [open, setOpen] = useState(false)
  const [state, action, pending] = useActionState(createReservation, initialState)

  useEffect(() => {
    if (state.success) {
      const timer = window.setTimeout(() => setOpen(false), 3200)
      return () => window.clearTimeout(timer)
    }
  }, [state.success])

  return (
    <>
      <Button size="lg" variant={variant} className="mt-10 h-12 rounded-full text-base font-semibold" onClick={() => setOpen(true)}>
        Reserve {kit}
      </Button>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false) }}>
          <section role="dialog" aria-modal="true" aria-labelledby="reserve-title" className="my-auto w-full max-w-lg rounded-3xl border border-border bg-card p-6 text-card-foreground shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Make it a trip</p>
                <h2 id="reserve-title" className="mt-2 font-serif text-3xl font-semibold">Reserve {kit}</h2>
                <p className="mt-2 text-sm text-muted-foreground">Send us your details and our team will confirm availability.</p>
              </div>
              <button type="button" aria-label="Close reservation form" onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-muted"><X className="size-5" /></button>
            </div>
            {state.success ? (
              <div role="status" className="mt-6 rounded-2xl border border-primary/30 bg-primary/10 p-5">
                <p className="font-semibold">{state.message}</p>
                <p className="mt-1 text-sm text-muted-foreground">We’ll be in touch using the contact details you provided.</p>
                <Button className="mt-4 rounded-full" onClick={() => { setOpen(false) }}>Done</Button>
              </div>
            ) : (
              <form action={action} className="mt-6 grid gap-4">
                <input type="hidden" name="kit" value={kit} />
                <label className="grid gap-1.5 text-sm font-medium">Full name
                  <input name="name" required autoComplete="name" className="h-11 rounded-xl border border-input bg-background px-3 font-normal" placeholder="Your name" />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">Email
                  <input name="email" type="email" required autoComplete="email" className="h-11 rounded-xl border border-input bg-background px-3 font-normal" placeholder="you@example.com" />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">Phone
                  <input name="phone" type="tel" required autoComplete="tel" className="h-11 rounded-xl border border-input bg-background px-3 font-normal" placeholder="+1 (555) 000-0000" />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">Pickup date
                  <input name="pickupDate" type="date" required min={new Date().toISOString().slice(0, 10)} className="h-11 rounded-xl border border-input bg-background px-3 font-normal" />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">Notes <span className="font-normal text-muted-foreground">(optional)</span>
                  <textarea name="notes" rows={3} maxLength={1000} className="resize-y rounded-xl border border-input bg-background px-3 py-2 font-normal" placeholder="Trip details, questions, or special requests..." />
                </label>
                {state.message && <p role="alert" className="text-sm text-destructive">{state.message}</p>}
                <Button type="submit" disabled={pending} className="h-12 rounded-full text-base font-semibold">{pending ? 'Sending…' : 'Send reservation request'}</Button>
                <p className="text-center text-xs text-muted-foreground">This is a reservation request, not a confirmed booking.</p>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  )
}
