import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@zenith/database";
import { ArrowLeft, Clock, User, Share2 } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  const article = await prisma.blogPost.findUnique({
    where: { slug },
  });

  if (!article) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-12 max-w-3xl space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to Articles</span>
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
            {article.category}
          </span>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Clock className="size-3.5" />
            <span>{article.readingTime}</span>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          {article.title}
        </h1>

        <div className="flex items-center gap-3 text-xs text-slate-500 pt-2 border-t border-slate-100">
          <div className="size-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
            ZE
          </div>
          <div>
            <span className="font-bold text-slate-800 block">{article.author}</span>
            <span>Published {new Date(article.publishedAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {article.coverImage && (
        <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden bg-slate-100 shadow-sm border border-slate-100">
          <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
        </div>
      )}

      <div className="text-slate-700 leading-relaxed text-base space-y-4 pt-4 border-t border-slate-100">
        <p>{article.content}</p>
        <p className="pt-4 text-xs text-slate-400 italic">
          Disclaimer: Technical guidelines are provided for general educational guidance. For site-specific soil trials or industrial effluent testing, consult Zenith Field Engineers directly.
        </p>
      </div>
    </article>
  );
}
