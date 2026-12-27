import { useCallback, useEffect, useState } from "react";
import { getBlogPost, getBlogPosts, getRelatedPosts } from "@/services/blog.service";

// Shared async state: loading skeleton, error with retry, then data.
const useAsync = (loader, deps) => {
  const [state, setState] = useState({ status: "loading", data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, status: "loading", error: null }));
    loader()
      .then((data) => {
        if (!cancelled) setState({ status: "success", data, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ status: "error", data: null, error });
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  return { ...state, retry };
};

// Blog list with category + search filters.
export const useBlogPosts = ({ category, search }) =>
  useAsync(() => getBlogPosts({ category, search }), [category, search]);

// One article plus its related posts.
export const useBlogPost = (id) =>
  useAsync(async () => {
    const post = await getBlogPost(id);
    const related = post ? await getRelatedPosts(id) : [];
    return { post, related };
  }, [id]);
