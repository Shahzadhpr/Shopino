import { FaRegStar, FaStar } from "react-icons/fa";
import { clampRating } from "@/services/comments.service";

// Star rating display, or an interactive picker when onChange is provided.
const StarRating = ({ value = 0, onChange = null, size = "text-base" }) => {
  const rating = clampRating(value);
  const stars = [1, 2, 3, 4, 5];
  if (!onChange) {
    return (
      <span className={`inline-flex items-center gap-0.5 ${size}`} role="img" aria-label={`امتیاز ${rating} از ۵`}>
        {stars.map((star) =>
          star <= Math.round(rating) ? (
            <FaStar key={star} className="text-amber-400" aria-hidden="true" />
          ) : (
            <FaRegStar key={star} className="text-slate-300" aria-hidden="true" />
          ),
        )}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1 ${size}`} role="radiogroup" aria-label="انتخاب امتیاز">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={rating === star}
          aria-label={`${star} ستاره`}
          onClick={() => onChange(star)}
          className="rounded p-0.5 transition hover:scale-110"
        >
          {star <= rating ? (
            <FaStar className="text-amber-400" aria-hidden="true" />
          ) : (
            <FaRegStar className="text-slate-300" aria-hidden="true" />
          )}
        </button>
      ))}
    </span>
  );
};

export default StarRating;
