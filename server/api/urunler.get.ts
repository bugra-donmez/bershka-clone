export default defineEventHandler(async (event) => {
  try {
    return await urunleriOku(event)
  } catch (e: any) {
    throw createError({ statusCode: 500, statusMessage: 'Ürünler okunamadı: ' + e.message })
  }
})
