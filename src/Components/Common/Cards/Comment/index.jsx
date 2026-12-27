import { TbThumbUp } from "react-icons/tb";
import StarRating from "@/Components/Common/StarRating";
import { toFa } from "@/lib/format";
import Message from "./Fragments/Message";
import UserProfile from "./Fragments/UserProfile";

// Format an ISO date for display; invalid dates render nothing.
const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("fa-IR");
};

// One product comment with title, rating, date and store replies.
const Comment = ({ comment }) => {
  if (!comment) return null;
  return (
    <article className="space-y-3 rounded-3xl border border-line bg-surface p-4 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <UserProfile name={comment.authorName} verified={comment.verifiedPurchase} isLocal={comment.isLocal} />
        <div className="flex items-center gap-3">
          {comment.rating ? <StarRating value={comment.rating} size="text-sm" /> : null}
          {comment.createdAt ? (
            <time className="text-xs text-muted" dateTime={comment.createdAt}>
              {formatDate(comment.createdAt)}
            </time>
          ) : null}
        </div>
      </div>
      {comment.title ? <h3 className="text-sm font-bold text-ink">{comment.title}</h3> : null}
      <Message message={comment.content} />
      {comment.helpfulCount ? (
        <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
          <TbThumbUp aria-hidden="true" />
          {toFa(comment.helpfulCount)} نفر این دیدگاه را مفید دانستند
        </p>
      ) : null}
      {comment.replies?.length ? (
        <div className="space-y-2 border-r-2 border-brand-100 pr-4">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="rounded-2xl bg-brand-50 p-3">
              <p className="mb-1 text-xs font-bold text-brand-800">{reply.authorName}</p>
              <Message message={reply.content} />
            </div>
          ))}
        </div>
      ) : null}
    </article>
  );
};

export default Comment;
