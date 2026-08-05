"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4.5 shrink-0 items-center justify-center rounded-[4px] border border-[#EFE7DD] dark:border-[#2A2A2A] bg-white dark:bg-[#181818] transition-colors outline-none focus-visible:border-[#F89B2D] focus-visible:ring-3 focus-visible:ring-[#F89B2D]/20 disabled:cursor-not-allowed disabled:opacity-50 data-checked:border-[#F89B2D] data-checked:bg-[#F89B2D] data-checked:text-white cursor-pointer",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3"
      >
        <CheckIcon className="stroke-[3]" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
