import { hataMesaji } from '../../app/utils/hata'

export default defineEventHandler(async (event) => {
  try {
    return await urunleriOku(event)
  } catch (e: unknown) {
    throw createError({ statusCode: 500, statusMessage: 'Ürünler okunamadı: ' + hataMesaji(e) })
  }
})
