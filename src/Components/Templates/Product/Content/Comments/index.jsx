import { useEffect, useRef } from "react";
import Comment from "@/Components/Common/Cards/Comment";
import SectionTitle from "@/Components/Common/SectionTitle";
import { CommentSkeleton } from "@/Components/Common/Skeleton";
import StarRating from "@/Components/Common/StarRating";
import { toFa } from "@/lib/format";
import CreateComment from "./Fragments/CreateComment";

const SORTS = [
  { id: "newest", label: "جدیدترین" },
  { id: "rating", label: "بیشترین امتیاز" },
  { id: "helpful", label: "مفیدترین" },
];

// Rating summary panel: average score plus per-star distribution bars.
const Summary = ({ summary }) => {
  if (!summary?.total) return null;
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-canvas p-4 sm:flex-row sm:items-center sm:gap-8">
      <div className="text-center sm:min-w-28">
        <p className="text-3xl font-bold text-ink">{summary.average.toLocaleString("fa-IR")}</p>
        <StarRating value={summary.average} size="text-sm" />
        <p className="mt-1 text-[11px] font-medium text-muted">از {toFa(summary.total)} دیدگاه</p>
      </div>
      <ul className="flex-1 space-y-1.5" aria-label="توزیع امتیازها">
        {summary.distribution.map(({ star, count }) => (
          <li key={star} className="flex items-center gap-2 text-[11px] font-medium text-muted">
            <span className="w-10 shrink-0">{toFa(star)} ستاره</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-line">
              <span
                className="block h-full rounded-full bg-gradient-to-l from-accent-500 to-brand-500 transition-all duration-500"
                style={{ width: `${summary.total ? (count / summary.total) * 100 : 0}%` }}
              />
            </span>
            <span className="w-6 shrink-0 text-left">{toFa(count)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Comments section: summary, sort pills, infinite list and local submit.
const ProductComments = ({ commentsState }) => {
  const {
    comments, summary, sort, setSort, hasNextPage,
    isLoading, isLoadingMore, error, reload, loadMore, submit,
  } = commentsState;
  const sentinelRef = useRef(null);

  // Infinite scroll: fetch the next page as the sentinel nears view.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasNextPage) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) loadMore();
      },
      { rootMargin: "240px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, loadMore]);

  return (
    <section
      id="product-comments"
      tabIndex={-1}
      className="scroll-mt-40 space-y-5 rounded-3xl border border-line bg-surface p-5 shadow-soft outline-none sm:p-6"
    >
      <SectionTitle text="دیدگاه خریداران" description="تجربه واقعی خریداران این محصول در شاپینو" />
      <Summary summary={summary} />

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-8">
        <div className="lg:col-span-3">
          <CreateComment onSubmit={submit} />
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="مرتب‌سازی دیدگاه‌ها">
            {SORTS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={sort === entry.id}
                onClick={() => setSort(entry.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  sort === entry.id
                    ? "bg-brand-600 text-white shadow-soft"
                    : "border border-line bg-surface text-ink-soft hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {entry.label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <>
              <CommentSkeleton />
              <CommentSkeleton />
            </>
          ) : error && !comments.length ? (
            <div className="rounded-3xl border border-accent-100 bg-accent-50 p-6 text-center text-sm text-accent-700">
              <p>دریافت دیدگاه‌ها ناموفق بود.</p>
              <button
                type="button"
                onClick={reload}
                className="mt-3 rounded-full bg-brand-600 px-5 py-2 font-semibold text-white"
              >
                تلاش دوباره
              </button>
            </div>
          ) : comments.length ? (
            <>
              {comments.map((comment) => (
                <Comment key={comment.id} comment={comment} />
              ))}
              <div ref={sentinelRef} aria-hidden="true" />
              {hasNextPage ? (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={loadMore}
                    disabled={isLoadingMore}
                    className="flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50"
                  >
                    {isLoadingMore ? (
                      <span className="size-4 animate-spin rounded-full border-2 border-brand-100 border-t-brand-600" />
                    ) : null}
                    دیدگاه‌های بیشتر
                  </button>
                </div>
              ) : null}
            </>
          ) : (
            <p className="rounded-3xl border border-line bg-canvas p-6 text-center text-sm text-muted">
              هنوز دیدگاهی برای این محصول ثبت نشده است؛ اولین نفر باشید.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductComments;
