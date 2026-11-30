'use server'

import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

export type ReservationState = {
  success: boolean
  message: string
}

export async function createReservation(
  _previousState: ReservationState,
  formData: FormData,
): Promise<ReservationState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const pickupDate = String(formData.get('pickupDate') ?? '').trim()
  const notes = String(formData.get('notes') ?? '').trim()
  const kit = String(formData.get('kit') ?? '').trim()

  if (!name || !email || !phone || !pickupDate || !kit) {
    return { success: false, message: 'Please complete all required fields.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: 'Please enter a valid email address.' }
  }
  if (new Date(pickupDate + 'T00:00:00') < new Date(new Date().toDateString())) {
    return { success: false, message: 'Pickup date cannot be in the past.' }
  }

  const reservation = {
    id: crypto.randomUUID(),
    name,
    email,
    phone,
    pickupDate,
    notes,
    kit,
    createdAt: new Date().toISOString(),
  }

  // Local persistence for self-hosted Node deployments. Vercel's filesystem is
  // ephemeral/read-only; connect a database before relying on this in production.
  const dataDir = path.join(process.cwd(), 'data')
  await mkdir(dataDir, { recursive: true })
  await appendFile(path.join(dataDir, 'reservations.jsonl'), JSON.stringify(reservation) + '\n', 'utf8')

  return { success: true, message: `Thanks, ${name}! Your ${kit} reservation request has been saved.` }
}
