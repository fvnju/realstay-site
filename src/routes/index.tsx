import { useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { useServerFn } from "@tanstack/react-start"
import { InstagramIcon, TiktokIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { toast } from "sonner"
import type { WaitlistDevice } from "@/server/waitlist"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GlareHover } from "@/components/ui/glare-hover"
import { Android } from "@/components/ui/android"
import { joinWaitlist } from "@/server/waitlist"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const Route = createFileRoute("/")({ component: App })

const secondaryMessage =
  "The new experience is coming for house hunters soon." as const

const socialLinks = [
  {
    label: "Instagram",
    handle: "@withrealstay",
    href: "https://www.instagram.com/withrealstay",
    icon: InstagramIcon,
  },
  {
    label: "TikTok",
    handle: "@realstay_",
    href: "https://www.tiktok.com/@realstay_",
    icon: TiktokIcon,
  },
] as const

function App() {
  const joinWaitlistAction = useServerFn(joinWaitlist)
  const [email, setEmail] = useState("")
  const [device, setDevice] = useState<WaitlistDevice | null>(null)
  const [isDeviceDialogOpen, setIsDeviceDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle")
  const [submitError, setSubmitError] = useState<string | null>(null)
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

  async function handleJoinWaitlist() {
    if (!isEmailValid || !device || isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")
    setSubmitError(null)

    try {
      await joinWaitlistAction({
        data: {
          email,
          device,
        },
      })
      setSubmitStatus("success")
      setIsDeviceDialogOpen(false)
      toast.success("You're on the waitlist.", {
        description: "We'll send early access details to your email.",
      })
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."

      setSubmitStatus("error")
      setSubmitError(message)
      toast.error("Waitlist signup failed.", {
        description: message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="antialiase relative flex min-h-svh min-w-svw flex-col-reverse items-center justify-center overflow-clip p-6 md:flex-row">
      <div className="hidden flex-1 flex-row-reverse md:flex md:items-center md:justify-center">
        <Android
          className="h-1/2"
          videoSrc="https://www.pexels.com/download/video/36065029/"
          // src="logo-phone-screen.png"
        />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center max-md:w-full md:items-start md:justify-start">
        <h1 className="self-start text-7xl font-medium tracking-tight text-balance text-[#015DC4] max-md:text-6xl md:w-xl">
          Get on the waitlist
        </h1>

        <h2 className="mt-4 self-start text-lg font-medium tracking-tight text-[#015DC4]/90 antialiased max-md:flex max-md:flex-wrap max-md:text-wrap md:text-xl">
          {secondaryMessage}
        </h2>

        <Input
          className="mt-8 h-12 self-start border-none bg-black/4 backdrop-blur-md max-md:max-w-full max-md:shrink max-md:text-base"
          style={{ maxWidth: `${secondaryMessage.length}ch` }}
          placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setSubmitStatus("idle")
            setSubmitError(null)
          }}
        />

        <Dialog
          open={isDeviceDialogOpen}
          onOpenChange={(open) => {
            setIsDeviceDialogOpen(open)

            if (open) {
              setSubmitStatus("idle")
              setSubmitError(null)
            }
          }}
          disablePointerDismissal
        >
          <DialogTrigger
            render={
              <Button
                className="smooth relative mt-3 self-start overflow-hidden px-0 py-6 max-sm:w-full"
                size="lg"
                disabled={!isEmailValid}
              />
            }
          >
            <GlareHover
              className="flex flex-1 items-center justify-center bg-accent px-12 py-6"
              background="#015DC4"
            >
              Get early access
            </GlareHover>
          </DialogTrigger>
          <DialogContent
            showCloseButton={false}
            className="border-[#015DC4]/10 bg-white/95 p-5 shadow-[0_24px_80px_-38px_rgba(1,93,196,0.8)] backdrop-blur-xl sm:max-w-md"
          >
            <DialogHeader>
              <DialogTitle className="text-xl tracking-tight text-[#015DC4]">
                Which phone do you use?
              </DialogTitle>
              <DialogDescription>
                We&apos;re building Realstay for mobile first. Tell us your
                device so we know where to send early access.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-2 py-2">
              <label
                htmlFor="owned-device"
                className="text-sm font-medium text-foreground"
              >
                Device owned
              </label>
              <Select
                value={device}
                onValueChange={(value) => {
                  setDevice(value)
                  setSubmitStatus("idle")
                  setSubmitError(null)
                }}
                modal={false}
              >
                <SelectTrigger id="owned-device" className="h-12">
                  <SelectValue placeholder="Choose Android, iPhone, or both" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="android">Android</SelectItem>
                  <SelectItem value="iphone">iPhone</SelectItem>
                  <SelectItem value="both">Both</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {submitStatus === "success" && (
              <p className="text-sm font-medium text-[#015DC4]">
                You&apos;re on the list.
              </p>
            )}

            {submitStatus === "error" && submitError && (
              <p className="text-sm font-medium text-destructive">
                {submitError}
              </p>
            )}

            <DialogFooter className="mt-1 border-[#015DC4]/10 bg-[#015DC4]/5">
              <Button
                className="smooth h-10 bg-[#015DC4] px-5 text-white hover:bg-[#015DC4]/90"
                disabled={!device || isSubmitting || submitStatus === "success"}
                onClick={handleJoinWaitlist}
              >
                {isSubmitting
                  ? "Joining..."
                  : submitStatus === "success"
                    ? "Joined"
                    : "Join waitlist"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <p className="mt-4 text-sm text-muted-foreground">
          Learn how we collect your information by visiting our{" "}
          <Link to="/privacy-policy" className="underline decoration-dashed">
            Privacy Policy
          </Link>
          .
        </p>

        <div
          className="mt-7 flex w-full max-w-136 flex-wrap gap-3"
          aria-label="Realstay social media profiles"
        >
          {socialLinks.map(({ label, handle, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Follow Realstay on ${label}`}
              className="smooth group/social inline-flex h-12 min-w-40 items-center gap-3 rounded-lg border border-[#015DC4]/12 bg-white/70 px-4 text-[#015DC4] shadow-[0_14px_35px_-24px_rgba(1,93,196,0.8)] backdrop-blur-md transition-[background-color,border-color,box-shadow,color] duration-300 ease-out hover:border-[#015DC4]/28 hover:bg-[#015DC4] hover:text-white hover:shadow-[0_18px_38px_-22px_rgba(1,93,196,0.95)] focus-visible:ring-3 focus-visible:ring-[#015DC4]/25 focus-visible:outline-none max-sm:flex-1 max-sm:justify-center"
            >
              <HugeiconsIcon
                icon={icon}
                size={20}
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <span className="text-sm font-semibold tracking-tight">
                {handle}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="absolute right-0 bottom-0 -z-10 translate-x-[36%] translate-y-[37%] opacity-40">
        <div className="absolute h-400 w-2.5 translate-y-[-32.7%] rotate-60 bg-[#015DC4] max-md:hidden md:ml-52.5 md:w-5.5 md:translate-x-[1200%] md:translate-y-[-26%] md:rotate-60"></div>
        <img src="splash.png" alt="logo" />
      </div>
    </div>
  )
}
