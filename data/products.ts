export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  price: number;
  oldPrice: number;
  fabric: string;
  description: string;
  coverImage: string;
  sizes: string[];
  colors: ProductColor[];
}

export const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];

export const PRODUCTS: Product[] = [
  {
    id: "marwa",
    sku: "10000194",
    name: "أونسومبل مروى",
    subtitle: "MARWA",
    price: 279,
    oldPrice: 350,
    fabric: "ثوب القطيفة (Gatifa) الفاخر",
    description:
      "طقم راقٍ وعصري يجمع بين الشياكة والراحة. قصة طويلة وواسعة مع أزرار أمامية ولمسة أنيقة عند الياقة، مصمم خصيصاً للمرأة المحجبة وكل امرأة تبحث عن إطلالة محتشمة وعصرية.",
    coverImage: "/images/marwa-all.jpg",
    sizes: SIZES,
    colors: [
      { name: "غرونا", hex: "#7A1C28", image: "/images/marwa-bordeaux.jpg" },
      { name: "الأسود", hex: "#141414", image: "/images/marwa-black.jpg" },
      { name: "الرمادي", hex: "#6E757C", image: "/images/marwa-grey.jpg" },
      { name: "البيج", hex: "#C8B39A", image: "/images/marwa-beige.jpg" },
      { name: "المارون", hex: "#5C3D31", image: "/images/marwa-brown.jpg" },
      { name: "الأخضر", hex: "#5E6B5A", image: "/images/marwa-green.jpg" },
    ],
  },
  {
    id: "elegance",
    sku: "10000182",
    name: "سورفيت إيليغونس",
    subtitle: "Élégance",
    price: 249,
    oldPrice: 320,
    fabric: "مونتوني ليكرا مريح وعالي الجودة",
    description:
      "سورفيت بتصميم عصري وأنيق يجمع بين الراحة، الستايل الرياضي والأناقة. قصة طويلة وانسيابية تمنحك حرية في الحركة طوال اليوم، مع تفاصيل مميزة على الأكمام ورباط أنيق يضيف لمسة عصرية ومحتشمة.",
    coverImage: "/images/elegance-all.jpg",
    sizes: SIZES,
    colors: [
      { name: "غرونا", hex: "#6B1D2A", image: "/images/elegance-bordeaux.jpg" },
      { name: "البيج", hex: "#D6C0A5", image: "/images/elegance-beige.jpg" },
      { name: "المارون", hex: "#4A322D", image: "/images/elegance-brown.jpg" },
      { name: "الأسود", hex: "#141414", image: "/images/elegance-black.jpg" },
      { name: "أزرق مارين", hex: "#1F2A44", image: "/images/elegance-all.jpg" },
    ],
  },
  {
    id: "rosalie",
    sku: "10000193",
    name: "مونطو روزالي",
    subtitle: "ROSALIE",
    price: 299,
    oldPrice: 380,
    fabric: "مونطو شتوي فاخر بقصة أنيقة وعصرية",
    description:
      "مانطو Rosalie بتصميم أنيق وعصري، مصمم خصيصاً للمرأة المحجبة وغير المحجبة. قطعة تجمع بين الشياكة والأنوثة وتناسب الإطلالات اليومية والمناسبات، مع 6 ألوان راقية تضيف لمسة فخامة لخزانتك.",
    coverImage: "/images/rosalie-all.jpg",
    sizes: SIZES,
    colors: [
      { name: "الأسود", hex: "#141414", image: "/images/rosalie-black.jpg" },
      { name: "المارون", hex: "#4A2E25", image: "/images/rosalie-brown.jpg" },
      { name: "غرونا", hex: "#5A1A26", image: "/images/rosalie-bordeaux.jpg" },
      { name: "زيتي", hex: "#3D4230", image: "/images/rosalie-olive.jpg" },
      { name: "البيج", hex: "#A87E5B", image: "/images/rosalie-beige.jpg" },
      { name: "الرمادي", hex: "#8B9096", image: "/images/rosalie-grey.jpg" },
    ],
  },
  {
    id: "camila",
    sku: "10000195",
    name: "أونسومبل كاميلا",
    subtitle: "CAMILA",
    price: 279,
    oldPrice: 350,
    fabric: "قماش Sofa Rip ناعم، دافئ وغير شفاف",
    description:
      "أونسومبل نسائي من قطعتين: فستان طويل بقصة مستقيمة وياقة عالية، مع جيلي طويل مفتوح بفتحات جانبية. قماش Sofa Rip سميك ودافئ يمنحكِ الأناقة والراحة والستر طوال أيام الخريف والشتاء.",
    coverImage: "/images/camila-all.jpg",
    sizes: SIZES,
    colors: [
      { name: "أسود", hex: "#141414", image: "/images/camila-black.jpg" },
      { name: "بني", hex: "#4E342E", image: "/images/camila-brown.jpg" },
      { name: "زيتي", hex: "#4A5238", image: "/images/camila-olive.jpg" },
      { name: "غرونا", hex: "#7A1C33", image: "/images/camila-bordeaux.jpg" },
      { name: "بيج غامق", hex: "#D2BC96", image: "/images/camila-beige.jpg" },
      { name: "رمادي", hex: "#9BA0A5", image: "/images/camila-grey.jpg" },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
