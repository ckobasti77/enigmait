import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, ArrowUpRight } from "lucide-react";
import {
  type PublicPostSummary,
  POST_CATEGORIES,
  formatPostDate,
  coverUrlOrNull,
} from "@/lib/convex";

type PostCardProps = {
  post: PublicPostSummary;
};

export default function PostCard({ post }: PostCardProps) {
  const categoryInfo = POST_CATEGORIES[post.category] ?? {
    label: post.category,
    shortLabel: post.category,
  };
  const coverUrl = coverUrlOrNull(post.coverUrl);

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-theme theme-card p-6 transition-all duration-300 hover:border-cyan-400/40 hover:shadow-lg">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex flex-col gap-4">
        {coverUrl ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-theme/60 bg-black/20">
            <Image
              src={coverUrl}
              alt={post.coverAlt || post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-2.5 text-xs text-theme-muted">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/5 px-2.5 py-0.5 font-accent text-[11px] uppercase tracking-wider text-cyan-300">
            {categoryInfo.shortLabel}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3 text-cyan-400/70" aria-hidden />
            <time dateTime={new Date(post.publishedAt).toISOString()}>
              {formatPostDate(post.publishedAt)}
            </time>
          </span>
          {post.readingMinutes ? (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-cyan-400/70" aria-hidden />
              <span>{post.readingMinutes} min čitanja</span>
            </span>
          ) : null}
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold leading-snug text-theme-primary transition-colors group-hover:text-cyan-300 md:text-2xl">
            <Link href={`/novosti/${post.slug}`} className="focus:outline-none">
              <span className="absolute inset-0" aria-hidden="true" />
              {post.title}
            </Link>
          </h2>
          <p className="line-clamp-3 text-sm leading-relaxed text-theme-muted md:text-base">
            {post.dek}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-theme/60 pt-4 text-xs text-theme-muted">
        <div className="flex items-center gap-2">
          <span className="font-medium text-theme-primary">{post.authorName}</span>
          {post.authorRole ? (
            <>
              <span aria-hidden>·</span>
              <span>{post.authorRole}</span>
            </>
          ) : null}
        </div>
        <span className="inline-flex items-center gap-0.5 text-cyan-400 group-hover:translate-x-0.5 transition-transform">
          Pročitaj
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </span>
      </div>
    </article>
  );
}
