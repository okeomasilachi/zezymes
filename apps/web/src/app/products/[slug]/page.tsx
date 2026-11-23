import { notFound } from "next/navigation";
import { prisma } from "@zenith/database";
import { ProductDetailView } from "@/components/product/ProductDetailView";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      division: true,
      images: { orderBy: { order: "asc" } },
      variants: true,
      reviews: { where: { isApproved: true }, orderBy: { createdAt: "desc" } },
    },
  });

  if (!product) {
    notFound();
  }

  const relatedProducts = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
      isAvailable: true,
    },
    take: 4,
    include: {
      images: true,
      category: true,
    },
  });

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />;
}
