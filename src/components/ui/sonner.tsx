"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4 text-[#3DBB63]" />
        ),
        info: (
          <InfoIcon className="size-4 text-blue-500" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4 text-[#F89B2D]" />
        ),
        error: (
          <OctagonXIcon className="size-4 text-[#EF4444]" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin text-[#F89B2D]" />
        ),
      }}
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-[#111111] group-[.toaster]:border-[#EFE7DD] group-[.toaster]:shadow-lg group-[.toaster]:rounded-xl font-medium text-sm p-4",
          description: "group-[.toast]:text-[#7A7A7A]",
          actionButton: "group-[.toast]:bg-[#111111] group-[.toast]:text-white",
          cancelButton: "group-[.toast]:bg-neutral-100 group-[.toast]:text-[#7A7A7A]",
          success: "group-[.toaster]:bg-white group-[.toaster]:text-[#111111] group-[.toaster]:border-[#EFE7DD]",
          error: "group-[.toaster]:bg-white group-[.toaster]:text-[#111111] group-[.toaster]:border-[#EFE7DD]",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
