/**
 * ALFRZ – Central Database for Products and Articles
 */

const PRODUCTS_DATA = [
  {
    id: "adidas-superstar-white",
    name: "Adidas Superstar White",
    brand: "Adidas",
    category: "Casual / Classic",
    price: 1300000,
    originalPrice: 1500000,
    sale: true,
    image: "https://aliffarras.page.gd/wp-content/uploads/2026/11/addidas-official-page-go-for-more-promotion-300x300.jpg",
    description: "Sepatu klasik legendaris yang lahir di lapangan basket tahun 1970-an dan menjadi ikon streetwear dunia. Dilengkapi dengan shell toe karet khas, upper kulit premium putih bersih dengan 3-Stripes bergerigi warna hitam kontras, serta sol karet cangkir yang tahan lama.",
    features: [
      "Upper kulit premium tahan lama",
      "Signature rubber shell toe legendaris",
      "Lining tekstil lembut dan nyaman",
      "Outsole karet dengan pola herringbone untuk grip optimal",
      "Warna: Cloud White / Core Black"
    ],
    sizes: [39, 40, 41, 42, 43, 44]
  },
  {
    id: "new-balance-470-black-silver",
    name: "New Balance 470 Black Silver",
    brand: "New Balance",
    category: "Running / Lifestyle",
    price: 1299000,
    originalPrice: 1699000,
    sale: true,
    image: "https://aliffarras.page.gd/wp-content/uploads/2026/11/download-1-300x356.jpg",
    description: "Kombinasi sempurna antara estetika lari retro tahun 2000-an dan kenyamanan sehari-hari. Menghadirkan upper mesh berpori dengan lapisan sintetis warna hitam dan aksen perak metalik yang futuristik.",
    features: [
      "Upper mesh bersirkulasi udara tinggi dengan overlay sintetis",
      "Bantalan midsole empuk untuk peredam benturan optimal",
      "Aksen reflektif perak metalik untuk visibilitas malam hari",
      "Outsole karet tahan abrasi",
      "Warna: Black / Metallic Silver"
    ],
    sizes: [40, 41, 42, 43, 44, 45]
  },
  {
    id: "salomon-xt-6-goretex",
    name: "Salomon XT-6 Goretex",
    brand: "Salomon",
    category: "Trail Running / GORE-TEX",
    price: 4500000,
    originalPrice: 5000000,
    sale: true,
    image: "https://aliffarras.page.gd/wp-content/uploads/2026/11/Zapatillas-Salomon-XT-6-GTX-Black-Talla-44_7-300x356.jpg",
    description: "Pilihan utama bagi pelari trail jarak ultra dan pecinta gorpcore urban. Dilengkapi membran GORE-TEX tahan air tanpa PFC, sistem Quicklace ikonik, chassis Agile System (ACS) untuk stabilitas maksimal di segala medan.",
    features: [
      "Membran tahan air GORE-TEX breathable bebas PFC",
      "Agile Chassis™ System (ACS) untuk stabilitas langkah di medan terjal",
      "Sistem tali tarik cepat Quicklace™ yang kuat",
      "Outsole Mud Contagrip® dengan cengkeraman maksimal",
      "Warna: Black / Ebony / Lunar Rock"
    ],
    sizes: [40, 41, 42, 43, 44]
  },
  {
    id: "new-balance-1906r",
    name: "New Balance 1906R",
    brand: "New Balance",
    category: "Retro Running / Lifestyle",
    price: 2299000,
    originalPrice: 2599000,
    sale: true,
    image: "images/new-balance-1906r.jpg",
    description: "Siluet retro-running teknis ikonik dari tahun 2000-an yang memadukan upper mesh berpori warna putih dengan aksen hitam dan emas metalik. Dilengkapi bantalan N-ergy untuk kenyamanan maksimal sepanjang hari.",
    features: [
      "Upper mesh breathable dengan overlay sintetis hitam dan metalik",
      "Bantalan tumit N-ergy untuk penyerapan benturan optimal",
      "Midsole ACTEVA LITE yang ringan dan responsif",
      "Stability Web pada outsole untuk dukungan lengkungan kaki",
      "Warna: White / Black / Metallic Gold"
    ],
    sizes: [39, 40, 41, 42, 43, 44, 45]
  },
  {
    id: "salomon-xt-4-og-gore-tex",
    name: "Salomon XT-4 OG GORE-TEX",
    brand: "Salomon",
    category: "Trail Running / GORE-TEX",
    price: 4700000,
    originalPrice: 4799000,
    sale: true,
    image: "images/salomon-xt-4-og-gore-tex.jpg",
    description: "Sepatu trail ikonik dengan desain arsip XT-4 yang dibekali membran tahan air GORE-TEX ePE dan rangka Agile Chassis™ Skeleton penuh. Memberikan stabilitas tinggi dan perlindungan optimal di medan basah maupun perkotaan.",
    features: [
      "Membran tahan air dan breathable GORE-TEX ePE",
      "Full-length Agile Chassis™ Skeleton (ACS) untuk stabilitas maksimal",
      "Upper ripstop mesh tahan abrasi dengan aksen grid reflektif",
      "Sistem tali tarik cepat Quicklace™ dan outsole Mud Contagrip®",
      "Warna: Black / Ebony / Silver"
    ],
    sizes: [40, 41, 42, 43, 44]
  },
  {
    id: "adidas-samba-og-black",
    name: "Adidas Samba OG Black",
    brand: "Adidas",
    category: "Casual / Classic",
    price: 1499000,
    originalPrice: 1800000,
    sale: true,
    image: "images/adidas-samba-og-black.jpg",
    description: "Siluet klasik abadi dari lapangan sepak bola indoor sejak 1950-an. Hadir dengan upper kulit hitam lembut, T-toe suede ikonik, 3-Stripes putih kontras, serta outsole karet gum klasik yang nyaman untuk gaya kasual sehari-hari.",
    features: [
      "Upper kulit full-grain premium dengan T-toe overlay suede",
      "Lining sintetis lembut untuk kenyamanan sepanjang hari",
      "Detail 3-Stripes bergerigi putih dan tulisan SAMBA emas metalik",
      "Outsole karet gum klasik dengan daya cengkeram tinggi",
      "Warna: Core Black / Cloud White / Gum"
    ],
    sizes: [39, 40, 41, 42, 43, 44]
  },
  {
    id: "new-balance-made-in-usa-992",
    name: "New Balance Made in USA 992",
    brand: "New Balance",
    category: "Heritage Running / Lifestyle",
    price: 4500000,
    originalPrice: 4999000,
    sale: true,
    image: "images/new-balance-made-in-usa-992.jpg",
    description: "Siluet ikonik seri 99X buatan Amerika Serikat dengan perpaduan suede babi premium, mesh berpori warna abu-abu klasik, serta bantalan ABZORB SBS untuk kenyamanan dan stabilitas superior.",
    features: [
      "Made in USA dengan material suede dan mesh premium",
      "Bantalan midsole ABZORB & ABZORB SBS pada tumit dan forefoot",
      "Midsole ENCAP untuk dukungan dan daya tahan ekstra",
      "Outsole karet Ndurance tahan abrasi",
      "Warna: Grey / Silver / White"
    ],
    sizes: [39, 40, 41, 42, 43, 44, 45]
  }
];

const ARTICLES_DATA = [
  {
    id: "persaingan-adidas-dan-nike",
    title: "Persaingan antara Adidas dan Nike",
    category: "RIVALITAS SNEAKERS",
    date: "03 November 2026",
    image: "https://aliffarras.page.gd/wp-content/uploads/2026/11/adidas-nike-768x513.jpg",
    excerpt: "Persaingan antara Adidas dan Nike adalah rivalitas yang ”abadi”, selayaknya dua raksasa yang saling menguji inovasi dan pengaruh budaya…",
    content: `Persaingan antara Adidas dan Nike adalah rivalitas yang ”abadi”, selayaknya dua raksasa yang saling menguji inovasi dan pengaruh budaya. 
    Dimulai dari dominasi Eropa oleh Adidas yang diprakarsai oleh Adolf Dassler, hingga terobosan revolusioner Nike di Amerika Serikat lewat teknologi Air dan kolaborasi ikonik bersama Michael Jordan.
    Hingga saat ini, kedua brand tidak hanya bertarung dalam hal performa olahraga, tetapi juga menjadi pilar utama dalam fashion streetwear global.`
  },
  {
    id: "sejarah-nike-arti-logo",
    title: "Sejarah Nike hingga Arti Logonya yang Unik",
    category: "SEJARAH BRAND",
    date: "03 November 2026",
    image: "https://aliffarras.page.gd/wp-content/uploads/2026/11/The-Nike-Swoosh-is-certainly-the-most-famous-brand-logo-in-sportswear-and-one-of-the-most-famous-in-the-world_.jpg",
    excerpt: "Nike memiliki logo yang sangat ikonik yaitu berupa centang yang melambangkan sayap dewi kemenangan Yunani Kuno…",
    content: `Nike memiliki logo yang sangat ikonik yaitu berupa centang yang melambangkan sayap Dewi Kemenangan Yunani Kuno, Nike. 
    Dirancang oleh mahasiswa desain grafis Carolyn Davidson pada tahun 1971 dengan bayaran awal hanya $35, lambang Swoosh ini kini menjadi salah satu logo paling bernilai dan paling mudah dikenali di muka bumi. 
    Swoosh melambangkan kecepatan, gerakan dinamis, dan motivasi tanpa batas.`
  },
  {
    id: "vans-sepatu-badut",
    title: "Vans pernah membuat Sepatu Badut",
    category: "CERITA UNIK",
    date: "03 November 2026",
    image: "https://aliffarras.page.gd/wp-content/uploads/2026/11/vans-sepatu-badut-768x430.jpg",
    excerpt: "Sebagai merek yang mengakar di ranah skateboard, Vans menancapkan dominasi dengan berbagai eksperimen desain unik di masa lalu…",
    content: `Sebagai merek yang mengakar di ranah skateboard, Vans menancapkan dominasi dengan berbagai eksperimen desain unik di masa lalu.
    Salah satu cerita paling unik dalam sejarah Vans adalah pembuatan sepatu badut khusus dengan sol karet waffle berukuran raksasa untuk para penghibur sirkus profesional pada era 1970-an.
    Eksperimen ini menunjukkan komitmen awal Vans untuk memproduksi sepatu khusus sesuai kebutuhan pemesan (custom order) langsung di pabrik Anaheim, California.`
  }
];

// Helper to format currency
function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2
  }).format(number);
}
