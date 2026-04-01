function main() {
  const hexval = "12"
  let powOfBase = hexval.length - 1
  let accum = 0
  for (let index = 0; index < hexval.length; index++ && powOfBase--) {
    console.log(index)
    const digit = parseInt(hexval[index])
    accum = digit * Math.pow(16, powOfBase)
  }
}


main()
