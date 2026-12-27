import { useEffect, useRef } from "react";
import { BsStars } from "react-icons/bs";
import Comment from "@/Components/Common/Cards/Comment";
import { CommentSkeleton } from "@/Components/Common/Skeleton";
import CreateComment from "./Fragments/CreateComment";

// Comments section: AI summary, cursor list with infinite scroll + load more.
const ProductComments = ({ product, commentsState }) => {
  const { comments, hasNextPage, isLoading, isLoadingMore, error, reload, loadMore, submit } =
    commentsState;
  const sentinelRef = useRef(null);

  // Infinite scroll: fetch the next cursor page as the sentinel nears view.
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
      className="scroll-mt-24 space-y-6 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-50 outline-none"
    >
      <h2 className="text-lg font-black text-slate-700">نظرات کاربران</h2>

      {product.commentSummary ? (
        <div className="space-y-3 rounded-2xl bg-sky-50/80 p-4">
          <p className="flex items-center gap-2 text-sm font-black text-slate-700">
            <span className="flex size-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <BsStars aria-hidden="true" />
            </span>
            خلاصه دیدگاه‌های خریدارها
            <span className="text-xs font-normal text-slate-400">تولیدشده با هوش مصنوعی</span>
          </p>
          <p className="text-sm leading-7 whitespace-pre-line text-slate-600">
            {product.commentSummary}
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-8">
        <div className="lg:col-span-3">
          <CreateComment onSubmit={submit} />
        </div>

        <div className="space-y-4 lg:col-span-5">
          {isLoading ? (
            <>
              <CommentSkeleton />
              <CommentSkeleton />
            </>
          ) : error && !comments.length ? (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center text-sm text-red-600">
              <p>دریافت نظرات ناموفق بود.</p>
              <button
                type="button"
                onClick={reload}
                className="mt-3 rounded-lg bg-blue-600 px-4 py-2 font-bold text-white"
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
                    className="flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-5 py-2.5 text-sm font-bold text-blue-600 transition hover:bg-sky-50"
                  >
                    {isLoadingMore ? (
                      <span className="size-4 animate-spin rounded-full border-2 border-sky-200 border-t-blue-600" />
                    ) : null}
                    بارگذاری نظرات بیشتر
                  </button>
                </div>
              ) : null}
            </>
          ) : (
            <p className="rounded-2xl border border-sky-100 bg-sky-50/50 p-6 text-center text-sm text-slate-500">
              هنوز نظری برای این محصول ثبت نشده است؛ اولین نفر باشید.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductComments;
