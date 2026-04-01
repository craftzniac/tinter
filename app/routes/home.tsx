import CopyIcon from "~/assets/copy";
import Button from "./components/button";
import { Input } from "./components/input";
import { cn, hexToRGBColor, rgbToHexColor } from "./components/utils";
import { useCallback, useEffect, useState } from "react";
import CheckIcon from "~/assets/check";
import type { InvalidColorPosition, Result, RGBColor } from "~/types";

type Tint = { color: string, percent: number }

const variantsCount = [2, 5, 10, 20] as const

export default function Home() {
  const [inputText, setInputText] = useState("#FD23AA    #9810FA")
  const [errMsg, setErrMsg] = useState("")
  const [tintsPerColor, setTintsPerColor] = useState<Array<Array<Tint>>>([])
  const [selectedVariantsCount, setSelectedVariantsCount] = useState<typeof variantsCount[number]>(variantsCount[1])

  const generate = useCallback(() => {
    const colorText = inputText.toUpperCase().trim()
    if (!colorText) {
      setErrMsg("Please enter a hex color")
      return;
    }
    setErrMsg("")
    const colors = parseInputText(colorText)
    const malformedColorsIndex = colors.filter(c => c.ok == false).map(c => c.err)
    if (malformedColorsIndex.length > 0) {
      setErrMsg(`Invalid hexcodes: ${malformedColorsIndex.map(c => c + 1).join(", ")}`)
    }

    const tintsAccum: Array<Array<Tint>> = []
    for (let i = 0; i < colors.length; i++) {
      const colorRes = colors[i]
      if (colorRes.ok == true) {
        // generate tints for the valid colors
        tintsAccum.push(generateTints(colorRes.data, selectedVariantsCount))
      }
    }

    setTintsPerColor(tintsAccum)
  }, [inputText, selectedVariantsCount])

  useEffect(() => {
    generate()
  }, [inputText, selectedVariantsCount])

  return (
    <main className="w-full h-full flex justify-center p-4">
      <div className="w-full max-w-300 flex flex-col items-center gap-10 md:gap-20">
        <form onSubmit={(e) => {
          e.preventDefault()
          generate()
        }} className="flex flex-col gap-4 w-full max-w-200">
          <Input className="w-full  px-5 py-5 text-2xl" placeholder="#DD2390" msg={errMsg} msgClassName="text-red-500 text-lg" onChange={(e) => setInputText(e.target.value)} value={inputText} />
          <Button className="w-full text-3xl py-8">Generate tints</Button>
        </form>
        <section className="flex flex-col gap-4 w-full">
          {
            tintsPerColor.length == 0 ? (
              <div className="w-full h-full flex justify-center items-center">
                <p className="text-2xl font-medium text-gray-600">Specify color hex codes to show tints</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4 w-full">
                <div className="p-1 flex bg-gray-100 rounded-md w-fit gap-0.5">
                  {variantsCount.map(count => <Button onClick={() => setSelectedVariantsCount(count)} variant="ghost" size="icon-lg" className={cn("text-sm hover:bg-gray-200", count == selectedVariantsCount ? "bg-gray-300" : "")}>{count}</Button>)}
                </div>
                <div className="flex flex-col gap-8 overflow-x-auto w-full">
                  {
                    tintsPerColor.map(tints => (
                      <ul className="flex flex-col sm:flex-row  sm:items-center w-full mx-auto">
                        {
                          tints.map(color => (<li className="w-full flex min-w-24">
                            <PaletteItem color={color} />
                          </li>))
                        }
                      </ul>
                    ))
                  }
                </div>

              </div>
            )
          }
        </section >
      </div >
    </main >
  )
}

/* function generateTints(baseColor: RGBColor, tintFactor: 10 | 20 | 25 = 20): Array<Tint> { */

function generateTints(baseColor: RGBColor, numOfTints = 5): Array<Tint> {
  const HUNDRED_PERCENT = 100
  const tintFactor = Math.floor(HUNDRED_PERCENT / numOfTints);
  const UPPER = 255
  // New value = current value + ((255 − current value) × tint factor)
  const baseHex = rgbToHexColor(baseColor)
  const colors: Array<Tint> = [{ percent: 0, color: baseHex }];
  let accum: number = tintFactor
  let currColor: RGBColor = baseColor
  while (accum < HUNDRED_PERCENT) {
    colors.push(
      {
        percent: accum, color: rgbToHexColor((currColor = {
          r: currColor.r + ((UPPER - currColor.r) * (tintFactor / HUNDRED_PERCENT)),
          g: currColor.g + ((UPPER - currColor.g) * (tintFactor / HUNDRED_PERCENT)),
          b: currColor.b + ((UPPER - currColor.b) * (tintFactor / HUNDRED_PERCENT)),
        }))
      }
    )
    accum += tintFactor
  }
  return colors
}

function parseInputText(str: string): Array<Result<RGBColor, InvalidColorPosition>> {
  // split by space to get how many input strings were passed in
  let strs = str.split(" ")
  const res = strs.filter(str => str.trim().length > 0).map((str, index) => hexToRGBColor(str, index))
  return res
}

function PaletteItem({ color }: { color: Tint }) {
  const [isChecked, setIsChecked] = useState(false)
  return (
    <div className="flex flex-col gap-0.5 items-center w-full">
      <span className="text-text-muted text-sm">{color.percent ? `${color.percent}%` : "base"}</span>
      <label
        style={{ backgroundColor: color.color }} className={cn(`h-24 w-full text-text rounded-none group cursor-pointer flex items-center justify-center`)}
        onMouseLeave={() => {
          setIsChecked(false)
        }}
      >
        <Button
          onClick={async () => {
            await window.navigator.clipboard.writeText(color.color)
            setIsChecked(true)
          }} variant="secondary" className="group-hover:opacity-100 opacity-0 bg-white hover:bg-white text-text">
          {
            isChecked ? (
              <CheckIcon />
            ) : (
              <CopyIcon />
            )
          }
        </Button>
      </label>
      <span className="text-sm">{color.color}</span>
    </div>
  )
}

