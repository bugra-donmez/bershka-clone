export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  const urun = urunListesi.find(u => u.id === id)

  if (!urun) {
    throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı' })
  }

  return urun
})