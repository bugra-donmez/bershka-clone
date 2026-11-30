export const rakamlar = (v: string) => v.replace(/\D/g, '')

export function kartNoBicimle(v: string) {
  return rakamlar(v).slice(0, 16).replace(/(.{4})(?=.)/g, '$1 ')
}

export function sktBicimle(v: string) {
  let d = rakamlar(v).slice(0, 4)
  if (d.length > 2) d = `${d.slice(0, 2)}/${d.slice(2)}`
  return d
}

export function sktGecerliMi(v: string) {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v)) return false
  const ay = Number(v.slice(0, 2))
  const yil = 2000 + Number(v.slice(3, 5))
  const simdi = new Date()
  const buYil = simdi.getFullYear()
  const buAy = simdi.getMonth() + 1
  return !(yil < buYil || (yil === buYil && ay < buAy))
}

export function markaBul(no: string) {
  const d = rakamlar(no)
  if (/^4/.test(d)) return 'VISA'
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'MASTERCARD'
  if (/^(9792|65)/.test(d)) return 'TROY'
  return 'KART'
}