import { hataMesaji } from '../../../app/utils/hata'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id') ?? ''

  if (!/^\d+$/.test(id)) {
    throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı' })
  }

  let urun
  try {
    urun = await urunOku(event, id)
  } catch (e: unknown) {
    throw createError({ statusCode: 500, statusMessage: 'Ürün okunamadı: ' + hataMesaji(e) })
  }

  if (!urun) {
    throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı' })
  }

  return urun
})
