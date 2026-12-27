import { useCallback, useEffect, useRef, useState } from "react";
import { createComment, getComments } from "@/services/comments.service";

const PAGE_SIZE = 4;

// Sample comments with sort, cursor load-more, summary and local submit.
const useComments = (productId) => {
  const [comments, setComments] = useState([]);
  const [summary, setSummary] = useState(null);
  const [sort, setSort] = useState("newest");
  const [hasNextPage, setHasNextPage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const requestRef = useRef(0);
  const cursorRef = useRef(null);
  const hasNextRef = useRef(false);

  // Fetch the first page for the current sort (also used as retry).
  const reload = useCallback(async () => {
    if (!productId) return;
    const requestId = ++requestRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const page = await getComments(productId, { limit: PAGE_SIZE, sort });
      if (requestRef.current !== requestId) return;
      setComments(page.comments);
      setSummary(page.summary);
      cursorRef.current = page.nextCursor;
      hasNextRef.current = page.hasNextPage;
      setHasNextPage(page.hasNextPage);
    } catch (err) {
      if (requestRef.current === requestId) setError(err);
    } finally {
      if (requestRef.current === requestId) setIsLoading(false);
    }
  }, [productId, sort]);

  // Append the next cursor page, de-duplicating by comment id.
  const loadMore = useCallback(async () => {
    if (!productId || !hasNextRef.current || isLoadingMore) return;
    setIsLoadingMore(true);
    try {
      const page = await getComments(productId, {
        limit: PAGE_SIZE,
        cursor: cursorRef.current,
        sort,
      });
      setComments((previous) => {
        const seen = new Set(previous.map((comment) => comment.id));
        return [...previous, ...page.comments.filter((comment) => !seen.has(comment.id))];
      });
      cursorRef.current = page.nextCursor;
      hasNextRef.current = page.hasNextPage;
      setHasNextPage(page.hasNextPage);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [productId, isLoadingMore, sort]);

  // Save a comment locally, then refresh so summary and order stay correct.
  const submit = useCallback(
    async ({ content, rating, title, authorName }) => {
      const created = await createComment({ productId, content, rating, title, authorName });
      setSort("newest");
      await reload();
      return created;
    },
    [productId, reload],
  );

  useEffect(() => {
    reload();
    return () => {
      requestRef.current += 1;
    };
  }, [reload]);

  return {
    comments,
    summary,
    sort,
    setSort,
    hasNextPage,
    isLoading,
    isLoadingMore,
    error,
    reload,
    loadMore,
    submit,
  };
};

export default useComments;
