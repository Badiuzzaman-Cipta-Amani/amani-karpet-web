import workshop from "@/assets/images/amani-workshop-depan.webp"
import dustBeating from "@/assets/images/amani-rontok-debu.webp"
import loading from "@/assets/images/amani-muat-karpet.webp"
import homeService from "@/assets/images/amani-home-service.jpg"

/**
 * Amani's own photos. They live in src/assets so Astro can resize them and
 * write a srcset; render them with astro:assets <Image>, never a bare <img>.
 */
export const amaniPhotos = {
  workshop: {
    src: workshop,
    alt: "Workshop Amani Laundry Karpet di Cisaat, Sukabumi, dengan papan nama dan mobil antar jemput terparkir di depannya",
  },
  dustBeating: {
    src: dustBeating,
    alt: "Petugas Amani Laundry Karpet merontokkan debu karpet dengan mesin carpet beater sebelum karpet dicuci",
  },
  loading: {
    src: loading,
    alt: "Petugas memuat karpet bersih yang sudah dibungkus plastik ke mobil antar jemput Amani Laundry Karpet",
  },
  homeService: {
    src: homeService,
    alt: "Dua petugas home service Amani Laundry Karpet membawa mesin penyedot dan sikat sofa di depan mobil layanan",
  },
} as const
