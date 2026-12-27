import { useCallback, useEffect, useRef, useState } from "react";
import { createComment, getComments } from "@/services/comments.service";

const PAGE_SIZE = 10;

// Cursor-paginated comments with load-more and optimistic-safe submit.
const useComments = (productId) => {
  const [comments, setComments] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const requestRef = useRef(0);
  const cursorRef = useRef(null);
  const hasNextRef = useRef(false);

  // Fetch the first page (also used as retry after an error).
  const reload = useCallback(async () => {
    if (!productId) return;
    const requestId = ++requestRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const page = await getComments(productId, { limit: PAGE_SIZE });
      if (requestRef.current !== requestId) return;
      setComments(page.comments);
      cursorRef.current = page.nextCursor;
      hasNextRef.current = page.hasNextPage;
      setNextCursor(page.nextCursor);
      setHasNextPage(page.hasNextPage);
    } catch (err) {
      if (requestRef.current === requestId) setError(err);
    } finally {
      if (requestRef.current === requestId) setIsLoading(false);
    }
  }, [productId]);

  // Append the next cursor page, de-duplicating by comment id.
  const loadMore = useCallback(async () => {
    if (!productId || !hasNextRef.current || isLoadingMore) return;
    setIsLoadingMore(true);
    try {
      const page = await getComments(productId, {
        limit: PAGE_SIZE,
        cursor: cursorRef.current,
      });
      setComments((previous) => {
        const seen = new Set(previous.map((comment) => comment.id));
        return [...previous, ...page.comments.filter((comment) => !seen.has(comment.id))];
      });
      cursorRef.current = page.nextCursor;
      hasNextRef.current = page.hasNextPage;
      setNextCursor(page.nextCursor);
      setHasNextPage(page.hasNextPage);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [productId, isLoadingMore]);

  // Post a comment, then show the server copy (refetch if none was returned).
  const submit = useCallback(
    async ({ content, rating }) => {
      const created = await createComment({ productId, content, rating });
      if (created?.id || created?.content) {
        setComments((previous) => [
          { ...created, id: created.id ?? `local-${Date.now()}` },
          ...previous,
        ]);
      } else {
        await reload();
      }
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
    hasNextPage,
    nextCursor,
    isLoading,
    isLoadingMore,
    error,
    reload,
    loadMore,
    submit,
  };
};

export default useComments;
