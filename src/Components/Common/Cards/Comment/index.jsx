import StarRating from "@/Components/Common/StarRating";
import Message from "./Fragments/Message";
import UserProfile from "./Fragments/UserProfile";

// Format an ISO date for display; invalid dates render nothing.
const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("fa-IR");
};

// One product comment with rating, date, and seller replies.
const Comment = ({ comment }) => {
  if (!comment) return null;
  return (
    <article className="space-y-3 rounded-2xl border border-sky-100 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <UserProfile name={comment.authorName} />
        <div className="flex items-center gap-3">
          {comment.rating ? <StarRating value={comment.rating} size="text-sm" /> : null}
          {comment.createdAt ? (
            <time className="text-xs text-slate-400" dateTime={comment.createdAt}>
              {formatDate(comment.createdAt)}
            </time>
          ) : null}
        </div>
      </div>
      <Message message={comment.content} />
      {comment.replies?.length ? (
        <div className="space-y-2 border-r-2 border-sky-100 pr-4">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="rounded-xl bg-sky-50/70 p-3">
              <p className="mb-1 text-xs font-bold text-blue-700">{reply.authorName}</p>
              <Message message={reply.content} />
            </div>
          ))}
        </div>
      ) : null}
    </article>
  );
};

export default Comment;
