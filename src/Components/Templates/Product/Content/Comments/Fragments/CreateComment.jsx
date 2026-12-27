import { useState } from "react";
import { toast } from "sonner";
import StarRating from "@/Components/Common/StarRating";
import { toFa } from "@/lib/format";

// Local comment form (demo): name, title, star rating and plain-text body.
const CreateComment = ({ onSubmit }) => {
  const [authorName, setAuthorName] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputClass =
    "w-full rounded-2xl border border-line bg-surface px-3.5 text-sm text-ink transition focus:border-brand-400";

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = content.trim();
    if (text.length < 3) {
      setError("متن نظر را کامل‌تر بنویسید");
      return;
    }
    if (/[<>]/.test(text) || /[<>]/.test(title)) {
      setError("متن نظر نباید شامل کاراکترهای < یا > باشد");
      return;
    }
    setError("");
    setIsSubmitting(true);
    try {
      await onSubmit({ content: text, rating, title: title.trim(), authorName: authorName.trim() });
      setContent("");
      setTitle("");
      setRating(5);
      toast.success("نظر شما ثبت شد");
    } catch (err) {
      setError(err.message || "ثبت نظر ناموفق بود");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="h-max space-y-4 rounded-3xl border border-line bg-canvas p-4 lg:sticky lg:top-36"
    >
      <div>
        <h3 className="text-sm font-bold text-ink">ثبت دیدگاه</h3>
        <p className="mt-1 text-xs leading-6 text-muted">
          دیدگاه شما روی همین دستگاه ذخیره و بلافاصله نمایش داده می‌شود.
        </p>
      </div>
      <div className="flex items-center justify-between rounded-2xl bg-surface px-3.5 py-2.5">
        <span className="text-xs font-semibold text-ink-soft">امتیاز شما</span>
        <StarRating value={rating} onChange={setRating} size="text-xl" />
      </div>
      <div>
        <label htmlFor="comment-author" className="mb-1.5 block text-xs font-semibold text-ink-soft">
          نام نمایشی (اختیاری)
        </label>
        <input
          id="comment-author"
          value={authorName}
          onChange={(event) => setAuthorName(event.target.value.slice(0, 60))}
          placeholder="کاربر نمونه"
          className={`${inputClass} h-11`}
        />
      </div>
      <div>
        <label htmlFor="comment-title" className="mb-1.5 block text-xs font-semibold text-ink-soft">
          عنوان نظر (اختیاری)
        </label>
        <input
          id="comment-title"
          value={title}
          onChange={(event) => setTitle(event.target.value.slice(0, 80))}
          placeholder="خلاصه تجربه شما"
          className={`${inputClass} h-11`}
        />
      </div>
      <div>
        <label htmlFor="comment-content" className="mb-1.5 block text-xs font-semibold text-ink-soft">
          متن نظر
        </label>
        <textarea
          id="comment-content"
          value={content}
          onChange={(event) => setContent(event.target.value.slice(0, 1000))}
          rows={5}
          placeholder="تجربه‌تان از این محصول را بنویسید…"
          aria-invalid={Boolean(error)}
          className={`${inputClass} p-3.5 leading-7`}
        />
        <p className="mt-1 text-left text-[11px] text-muted">{toFa(content.length)} از {toFa(1000)}</p>
      </div>
      {error ? (
        <p role="alert" className="rounded-2xl bg-accent-50 px-3.5 py-2.5 text-xs font-semibold text-accent-700">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-600 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-700"
      >
        {isSubmitting ? (
          <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        ) : null}
        ثبت نظر
      </button>
    </form>
  );
};

export default CreateComment;
