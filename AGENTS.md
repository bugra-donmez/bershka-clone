# AGENTS.md

Yapay zeka ajanları için özet. Ayrıntılı ve geçerli kurallar [CLAUDE.md](CLAUDE.md) içindedir; hocanın gereksinimleri [GEREKSINIMLER.md](GEREKSINIMLER.md) dosyasındadır ve çelişki olursa o geçerlidir.

- Yığın: Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript (strict), Pinia, Firebase Auth + Firestore, Express API (`server-api/`).
- Atomic Design: `atoms` → `molecules` → `organisms` → `layouts` → `pages`. Atom ve molekül store ya da veri çekme kullanmaz.
- Arayüz metinleri, dosya ve değişken adları Türkçedir.
- Yapılmaz: Options API, açık `any`, `json-server`, Bershka API'lerine istek, telifli görsel ya da logo, `.env` okuma, gerçek ödeme.
- Git yazma komutlarını yalnızca kullanıcı çalıştırır.
