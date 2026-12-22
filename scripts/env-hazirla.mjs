// `npm install` sonrasında çalışır (postinstall): `.env` yoksa `.env.example` dosyasını kopyalar.
// Dosya içeriği okunmaz ve yazdırılmaz. Var olan `.env` değiştirilmez. Hata kurulumu durdurmaz.
import { constants, copyFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

try {
  const hedef = fileURLToPath(new URL('../.env', import.meta.url))
  const ornek = fileURLToPath(new URL('../.env.example', import.meta.url))

  if (!existsSync(hedef) && existsSync(ornek)) {
    copyFileSync(ornek, hedef, constants.COPYFILE_EXCL)
  }
} catch {
  // Kopyalanamazsa sessizce devam edilir; `.env` elle oluşturulabilir.
}
