// import assert from "node:assert";
import { twMerge, type ClassNameValue } from "tailwind-merge";
import type { InvalidColorPosition, Result, RGBColor } from "~/types";

export function cn(...classes: ClassNameValue[]) {
  return twMerge(classes)
}

const BASE16 = 16
const hexDigits = {
  "0": 0,
  "1": 1,
  "2": 2,
  "3": 3,
  "4": 4,
  "5": 5,
  "6": 6,
  "7": 7,
  "8": 8,
  "9": 9,
  "A": 10,
  "B": 11,
  "C": 12,
  "D": 13,
  "E": 14,
  "F": 15,
} as const


/*
 * only operates on integers, ignores the mantissa
* */
export function base10ToHex(num: number): string {   // e.g 16 base 10 =  10 base 16
  const BASE = 16
  let quotient: number = parseInt(num + "") // ignore any decimal parts from original number
  const remainders: string[] = []

  do {
    let remainder = quotient % BASE
    quotient = Math.floor(quotient / BASE)

    if (remainder < 10) {
      remainders.push(remainder + "")
    } else {
      switch (remainder) {
        case 10: remainders.push("A"); break;
        case 11: remainders.push("B"); break;
        case 12: remainders.push("C"); break;
        case 13: remainders.push("D"); break;
        case 14: remainders.push("E"); break;
        case 15: remainders.push("F"); break;
      }
    }
  } while (quotient > 0)

  const hex = remainders.reverse().join("")
  return hex.length == 1 ? `0${hex}` : hex
}

export function rgbToHexColor(color: RGBColor): string {
  return `#${base10ToHex(color.r)}${base10ToHex(color.g)}${base10ToHex(color.b)}`
}

export function Ok<T>(val: T): { ok: true, data: T } {
  return { ok: true, data: val }
}

export function Err<E>(err: E): { ok: false, err: E } {
  return { ok: false, err }
}

export function hexToRGBColor(hex: string, index: number): Result<RGBColor, InvalidColorPosition> {
  const errRes = Err(index)
  hex = hex.trim()

  // skip the # if there's a # at the start of the string
  if (hex[0] == "#") {
    hex = hex.slice(1)
    if (hex.length < 6) {  // any length less than 6 is invalid
      return errRes
    }
  }

  let valRed: Result<number, string>
  let valGreen: Result<number, string>
  let valBlue: Result<number, string>

  const redHex = hex[0] + hex[1]
  const greenHex = hex[2] + hex[3]
  const blueHex = hex[4] + hex[5]
  // console.log(`redHex:${redHex}, greenHex:${greenHex},  blueHex:${blueHex}`)

  if (
    (valRed = hexToBase10(redHex)).ok == false || (valGreen = hexToBase10(greenHex)).ok == false || (valBlue = hexToBase10(blueHex)).ok == false) {
    return errRes
  }

  const rgbColor = {
    r: valRed.data,
    g: valGreen.data,
    b: valBlue.data
  }

  // console.log(rgbColor)

  return Ok(rgbColor)
}

function hexToBase10(hexval: string): Result<number, string> {
  type HexDigit = keyof typeof hexDigits

  let valBase10 = 0

  let powOfBase = hexval.length - 1
  // TODO: INVESTIGATE HOW increment expression of for loop is executed
  for (let index = 0; index < hexval.length; ++index && --powOfBase) {
    const digit = hexval[index]
    if (digit in hexDigits) {
      const digitVal = hexDigits[digit as HexDigit]
      const step = digitVal * Math.pow(BASE16, powOfBase)
      valBase10 += step
    } else {
      return { ok: false, err: "" }
    }
  }
  return { ok: true, data: valBase10 }
}


// function test() {
//   let actual: any = base10ToHex(5)
//   let expected: any = "05"
//   assert(actual == expected)
//   actual = hexToBase10("05")
//   expected = 5
//   assert(actual.data == expected)
// }
// test()




