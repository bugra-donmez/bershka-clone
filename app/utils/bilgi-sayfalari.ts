import type { BilgiBaglanti, BilgiSayfaAnahtar, BilgiSayfaVerisi, FormSecenek } from '~/types/bilgi'

// Örnek metinler, ders projesi. Gerçek şirket, adres, telefon ya da e-posta içermez.

export const BILGI_SAYFALARI: Record<BilgiSayfaAnahtar, BilgiSayfaVerisi> = {
  hakkimizda: {
    anahtar: 'hakkimizda',
    yol: '/hakkimizda',
    menuAd: 'Hakkımızda',
    baslik: 'Hakkımızda',
    aciklama: 'Bu ders projesinin amacı ve kapsamı hakkında örnek bilgilendirme metni.',
    bolumler: [
      {
        baslik: 'Projenin amacı',
        paragraflar: [
          'Bu site, bir e-ticaret deneyiminin ürün keşfinden sipariş takibine kadar olan akışını öğrenmek için hazırlanmış bir ders projesidir.',
          'Sitede satış yapılmaz, gerçek ödeme alınmaz ve gerçek ürün gönderilmez.'
        ]
      },
      {
        baslik: 'Neler var?',
        paragraflar: [
          'Kategori sayfaları, ürün detayı, sepet, favoriler, ödeme adımları ve hesap sayfaları çalışan örneklerle sunulur.',
          'Görseller ve ürün bilgileri örnek veridir.'
        ]
      }
    ]
  },
  sss: {
    anahtar: 'sss',
    yol: '/sss',
    menuAd: 'Sık sorulan sorular',
    baslik: 'Sık sorulan sorular',
    aciklama: 'Sipariş, ödeme, kargo ve iade hakkında sık sorulan soruların örnek cevapları.',
    bolumler: [],
    sorular: [
      {
        soru: 'Nasıl sipariş verebilirim?',
        cevap: 'Ürün sayfasında bedenini seçip sepete ekle, ardından sepetten ödeme adımlarına geç. Bu sitede gerçek sipariş oluşmaz.'
      },
      {
        soru: 'Hangi ödeme yöntemlerini kullanabilirim?',
        cevap: 'Ödeme adımında örnek bir kart formu bulunur. Gerçek kart bilgisi girilmemelidir, hiçbir ödeme alınmaz.'
      },
      {
        soru: 'Siparişimi nereden takip ederim?',
        cevap: 'Giriş yaptıktan sonra hesabındaki "Siparişlerim" sayfasından siparişlerini görebilirsin.'
      },
      {
        soru: 'Siparişimi nasıl iade ederim?',
        cevap: 'Hazırlanıyor durumundaki siparişlerin tamamı hesabındaki "Siparişlerim" sayfasından iade edilebilir.'
      },
      {
        soru: 'Bedenim tükenmişse ne yapabilirim?',
        cevap: 'Tükenen bedenler ürün sayfasında işaretlenir. Başka bir beden ya da renk seçebilirsin.'
      }
    ]
  },
  iletisim: {
    anahtar: 'iletisim',
    yol: '/iletisim',
    menuAd: 'İletişim',
    baslik: 'İletişim',
    aciklama: 'Bize ulaşın: iletişim formu ve örnek iletişim bilgileri.',
    bolumler: [
      {
        baslik: 'Bize ulaş',
        paragraflar: [
          'Sorularını aşağıdaki formla iletebilirsin. Form bu projede hiçbir yere gönderilmez.',
          'Örnek e-posta: destek@ornek.example'
        ]
      }
    ]
  },
  gizlilik: {
    anahtar: 'gizlilik',
    yol: '/gizlilik',
    menuAd: 'Gizlilik politikası',
    baslik: 'Gizlilik politikası',
    aciklama: 'Kişisel verilerin nasıl işlendiğine dair örnek gizlilik politikası metni.',
    bolumler: [
      {
        baslik: 'Toplanan bilgiler',
        paragraflar: [
          'Hesap oluştururken verdiğin e-posta, ad ve adres bilgileri yalnızca sitenin çalışması için kullanılır.',
          'Kart bilgileri saklanmaz.'
        ]
      },
      {
        baslik: 'Bilgilerin kullanımı',
        paragraflar: [
          'Bilgilerin siparişlerini göstermek ve hesabını yönetmek dışında bir amaçla kullanılmaz ve üçüncü kişilerle paylaşılmaz.'
        ]
      },
      {
        baslik: 'Haklarınız',
        paragraflar: [
          'Hesabındaki bilgilere erişebilir, bunları düzeltebilir ya da hesabının silinmesini isteyebilirsin.'
        ]
      }
    ]
  },
  'iade-kosullari': {
    anahtar: 'iade-kosullari',
    yol: '/iade-kosullari',
    menuAd: 'İade koşulları',
    baslik: 'İade ve değişim koşulları',
    aciklama: 'Sipariş iadesi ve değişim süreci hakkında örnek koşullar.',
    bolumler: [
      {
        baslik: 'İade hakkı',
        paragraflar: [
          'Bu sitede yalnızca "Hazırlanıyor" durumundaki siparişler iade edilebilir.',
          'İade, siparişin tamamı için yapılır; kısmi iade yoktur.'
        ]
      },
      {
        baslik: 'İade sonrası',
        paragraflar: [
          'İade edilen siparişin ürünleri stoğa geri eklenir ve sipariş "İade edildi" olarak görünür.',
          'Gerçek ödeme alınmadığı için para iadesi yapılmaz.'
        ]
      },
      {
        baslik: 'Değişim',
        paragraflar: ['Değişim için siparişi iade edip yeni sipariş verebilirsin.']
      }
    ]
  },
  'kullanim-kosullari': {
    anahtar: 'kullanim-kosullari',
    yol: '/kullanim-kosullari',
    menuAd: 'Kullanım koşulları',
    baslik: 'Kullanım koşulları',
    aciklama: 'Siteyi kullanırken geçerli olan örnek kullanım koşulları.',
    bolumler: [
      {
        baslik: 'Genel',
        paragraflar: [
          'Bu site eğitim amaçlıdır. Siteyi kullanarak burada yapılan işlemlerin gerçek bir satış olmadığını kabul edersin.'
        ]
      },
      {
        baslik: 'Hesap sorumluluğu',
        paragraflar: ['Hesap bilgilerinin gizliliğinden sen sorumlusun. Gerçek kişisel bilgi girmemen önerilir.']
      },
      {
        baslik: 'Fikri haklar',
        paragraflar: [
          'Sitedeki görseller örnek görsellerdir. Marka adları ilgili hak sahiplerine aittir.'
        ]
      }
    ]
  }
}

export const BILGI_BAGLANTILARI: BilgiBaglanti[] = Object.values(BILGI_SAYFALARI).map(s => ({
  yol: s.yol,
  ad: s.menuAd
}))

export const ILETISIM_KONULARI: FormSecenek[] = [
  { deger: 'siparis', ad: 'Sipariş' },
  { deger: 'iade', ad: 'İade' },
  { deger: 'odeme', ad: 'Ödeme' },
  { deger: 'diger', ad: 'Diğer' }
]
