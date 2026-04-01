import type { ComponentProps } from "react"
import { cn } from "./utils"

type Props = ComponentProps<"input"> & { label?: string, msg?: string, msgClassName?: string }

export function Input({ msg = "", msgClassName = "", label = "", className, ...otherProps }: Props) {
  const inputStyles: string = cn("flex items-center px-3 py-2 justify-center rounded-md duration-150 transition-colors border border-border", className)

  const msgStyle = cn("text-xs text-text-muted")
  return (
    <div className="flex flex-col gap-0.5">
      <label className="flex flex-col">
        {label && <span className="text-sm font-medium text-text-muted">{label}</span>}
        <input {...otherProps} className={inputStyles} />
      </label>
      {msg && <p className={cn(msgStyle, msgClassName)}>{msg}</p>}
    </div>
  )
}


