import React from "react";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@zenith/database";
import { ArrowRight, Clock } from "lucide-react";

export const revalidate = 60;

export default async function BlogIndexPage() {
  let articles: any[] = [];
  try {
    articles = await prisma.blogPost.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: "desc" },
    });
  } catch {
    articles = [
      {
        id: "art-1",
        title: "How Bio-Enzymatic Fertilizers Accelerate Crop Yields and Restore Soil Life",
        slug: "how-bio-enzymatic-fertilizers-accelerate-crop-yields",
        summary: "Understanding the biological mechanisms of Agric Zyme 3x: how natural catalysts unbind micro-nutrients in depleted tropical soils.",
        category: "Agriculture & Soil",
        author: "Agronomy Technical Director",
        publishedAt: new Date(),
        coverImage: "/images/programs/agro-program.jpg",
      },
      {
        id: "art-2",
        title: "Modern Aquaculture: Accelerating Catfish Maturation with Fish Zyme",
        slug: "modern-aquaculture-accelerating-catfish-maturation",
        summary: "Field trial data demonstrating how enzyme feed coating enhances protein assimilation and eliminates bottom pond sludge.",
        category: "Aquaculture",
        author: "Aquaculture Specialist",
        publishedAt: new Date(Date.now() - 86400000 * 3),
        coverImage: "/images/products/fish-zyme.jpeg",
      },
      {
        id: "art-3",
        title: "Ecological Bioremediation: Breaking Down Oilfield Hydrocarbon Spills",
        slug: "ecological-bioremediation-breaking-down-oilfield-spills",
        summary: "How EnviroTech enzymes speed up aliphatic and aromatic hydrocarbon degradation without toxic chemical surfactants.",
        category: "EnviroTech",
        author: "Environmental Engineer",
        publishedAt: new Date(Date.now() - 86400000 * 7),
        coverImage: "/images/programs/envirotech-program.jpg",
      },
    ];
  }

  return (
    <div className="container mx-auto px-4 py-12 space-y-10 max-w-6xl">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1E73BE] bg-emerald-50 px-3 py-1 rounded-full">
          Knowledge Base & Research
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Educational Articles & Field Insights
        </h1>
        <p className="text-sm text-slate-500">
          Learn how biological enzymes optimize farming yields, disease resistance, and environmental safety.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <article
            key={article.id}
            className="group flex flex-col justify-between bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-lg transition-all"
          >
            <div>
              {article.coverImage && (
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-bold text-white bg-[#1E73BE]/90 px-2.5 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-6 space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock className="size-3.5" />
                  <span>{article.readingTime}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1E73BE] transition-colors leading-snug">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                href={`/blog/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E73BE] hover:underline"
              >
                <span>Read Full Article</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
