import { createServerFn } from "@tanstack/react-start"
import { getRequestHeader } from "@tanstack/react-start/server"
import { sql } from "drizzle-orm"
import { z } from "zod"

import { getDb } from "./db.server"
import { waitlistSignups } from "./db/schema"

export const waitlistDevices = ["android", "iphone", "both"] as const

export type WaitlistDevice = (typeof waitlistDevices)[number]

const waitlistInputSchema = z.object({
  email: z
    .string()
    .trim()
    .email()
    .max(254)
    .transform((email) => email.toLowerCase()),
  device: z.enum(waitlistDevices),
})

function getClientIp() {
  const forwardedFor = getRequestHeader("x-forwarded-for")
  const forwardedIp = forwardedFor?.split(",").at(0)?.trim()

  return (
    getRequestHeader("cf-connecting-ip")?.trim() ||
    getRequestHeader("x-real-ip")?.trim() ||
    forwardedIp ||
    null
  )
}

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((data) => waitlistInputSchema.parse(data))
  .handler(async ({ data }) => {
    const db = getDb()
    const userAgent = getRequestHeader("user-agent")?.slice(0, 1000) || null
    const ipAddress = getClientIp()

    const [signup] = await db
      .insert(waitlistSignups)
      .values({
        email: data.email,
        device: data.device,
        userAgent,
        ipAddress,
      })
      .onConflictDoUpdate({
        target: waitlistSignups.email,
        set: {
          device: data.device,
          userAgent,
          ipAddress,
          updatedAt: sql`now()`,
        },
      })
      .returning({ id: waitlistSignups.id })

    return {
      id: signup.id,
      success: true,
    }
  })
