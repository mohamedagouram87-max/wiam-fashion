import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductById } from "@/data/products";
import { SITE_CONFIG } from "@/lib/config";
import ProductDetailClient from "@/components/ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: `المنتج غير موجود | ${SITE_CONFIG.brandAr}`,
    };
  }

  return {
    title: `${product.name} (${product.subtitle}) — ${product.price} د.م | ${SITE_CONFIG.brandAr}`,
    description: `${product.description} الثمن: ${product.price} د.م مع الدفع عند الاستلام والتوصيل لجميع مدن المغرب.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
