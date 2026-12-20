// Nitro (createError) ve $fetch hatalarının taşıdığı alanlar
export interface ApiHataYaniti {
  statusCode?: number
  statusMessage?: string
  message?: string
  data?: unknown
}
