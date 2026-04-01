import { cloneElement, type ComponentProps, type HTMLProps, type ReactElement, type ReactNode } from "react"
import { cn } from "./utils"

type Props = {
  variant?: "primary" | "secondary" | "ghost" | "outline",
  size?: /* "icon-sm" | "sm"  |   "lg"  | */   "icon" | "base" | "icon-lg"
} & ComponentProps<"button">

function getSizeStyle(size: Props["size"] = "base") {
  switch (size) {
    // case "icon-sm": return "h-8 w-8 overflow-hidden text-base"
    // case "sm": return "h-8 px-3  text-base gap-1"

    case "icon": return "h-8 w-8 overflow-hidden text-lg"
    case "base": return "h-12 px-4 w-fit text-lg  gap-1"
    case "icon-lg": return "h-10  w-10 overflow-hidden text-xl"
  }
}

function getVariantStyle(variant: Props["variant"] = "primary"): string {
  switch (variant) {
    case "primary": return "bg-primary hover:bg-primary-hover text-text-inverse"
    case "secondary": return "bg-secondary hover:bg-secondary-hover text-text-inverse"
    case "ghost": return "bg-transparent hover:bg-gray-100"
    case "outline": return "border-border text-text border bg-white hover:bg-gray-50"
  }
}

export default function Button(props: Props & { asChild: true, children: ReactElement }): ReactElement;
export default function Button(props: Props & { asChild?: false, children: ReactNode }): ReactElement;
export default function Button({
  size, variant, asChild, children, ...otherProps
}: Props & { asChild?: boolean, children: ReactElement | ReactNode }): ReactElement {
  const buttonStyles: string = cn("flex items-center justify-center font-medium rounded-md duration-150 transition-colors", getSizeStyle(size), getVariantStyle(variant), otherProps.className)

  if (asChild) {
    if (!children) {
      return <></>
    }
    return cloneElement(children as ReactElement<HTMLProps<HTMLElement>>, {
      ...otherProps,
      className: cn(buttonStyles, (children as any).props.className),
    })
  }

  return (
    <button {...otherProps} className={buttonStyles}>
      {children ?? <></>}
    </button>
  )
}
