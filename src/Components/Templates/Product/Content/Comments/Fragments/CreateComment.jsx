import { useState } from "react";
import { Link, useLocation } from "react-router";
import { toast } from "sonner";
import StarRating from "@/Components/Common/StarRating";
import { getUserRole } from "@/Components/Common/RouteProtection";
import { useAuthContext } from "@/Context/useAuthContext";

// Comment form restricted to logged-in normal users; guests go to login.
const CreateComment = ({ onSubmit }) => {
  const { user, isLoading } = useAuthContext();
  const location = useLocation();
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shell =
    "h-max space-y-4 rounded-2xl border border-sky-100 bg-sky-50/50 p-4 lg:sticky lg:top-24";

  if (isLoading) {
    return <div className={`${shell} animate-pulse`} aria-hidden="true"><div className="h-40 rounded-xl bg-sky-100" /></div>;
  }

  if (!user) {
    // Return to this product (comments anchor) after a safe internal login.
    const redirect = encodeURIComponent(`${location.pathname}#product-comments`);
    return (
      <div className={shell}>
        <h3 className="text-sm font-black text-slate-700">ثبت دیدگاه</h3>
        <p className="text-sm leading-7 text-slate-500">
          برای ثبت نظر و امتیاز، ابتدا وارد حساب کاربری خود شوید.
        </p>
        <Link
          to={`/auth?redirect=${redirect}`}
          className="flex h-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700"
        >
          ورود و ثبت نظر
        </Link>
      </div>
    );
  }

  if (getUserRole(user) !== "user") {
    return (
      <div className={shell}>
        <h3 className="text-sm font-black text-slate-700">ثبت دیدگاه</h3>
        <p className="text-sm leading-7 text-slate-500">
          ثبت دیدگاه فقط برای کاربران عادی فعال است.
        </p>
      </div>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = content.trim();
    if (text.length < 3) {
      toast.error("متن نظر را کامل‌تر بنویسید");
      return;
    }
    setIsSubmitting(true);
    try {
      await onSubmit({ content: text, rating });
      setContent("");
      setRating(5);
      toast.success("نظر شما ثبت شد");
    } catch (err) {
      toast.error(err.message || "ثبت نظر ناموفق بود");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={shell} noValidate>
      <h3 className="text-sm font-black text-slate-700">ثبت دیدگاه</h3>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">امتیاز شما</span>
        <StarRating value={rating} onChange={setRating} size="text-xl" />
      </div>
      <div>
        <label htmlFor="comment-content" className="text-xs text-slate-500">
          متن نظر
        </label>
        <textarea
          id="comment-content"
          value={content}
          onChange={(event) => setContent(event.target.value.slice(0, 1000))}
          rows={5}
          placeholder="تجربه‌تان از این محصول را بنویسید…"
          className="mt-1.5 w-full rounded-xl border border-sky-100 bg-white p-3 text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700"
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
