import { useState, useCallback } from "react";

const API_BASE = "/search";

export function useSearch() {
  const [results, setResults]   = useState(null);  // null = not yet searched
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const search = useCallback(async ({ q, category, minPrice, maxPrice }) => {
    // Client-side price validation
    const min = minPrice !== "" ? parseFloat(minPrice) : undefined;
    const max = maxPrice !== "" ? parseFloat(maxPrice) : undefined;

    if (minPrice !== "" && isNaN(min)) {
      setError("Min price must be a valid number.");
      return;
    }
    if (maxPrice !== "" && isNaN(max)) {
      setError("Max price must be a valid number.");
      return;
    }
    if (min !== undefined && max !== undefined && min > max) {
      setError("Min price cannot be greater than max price.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const params = new URLSearchParams();
      if (q)        params.append("q", q);
      if (category) params.append("category", category);
      if (minPrice) params.append("minPrice", minPrice);
      if (maxPrice) params.append("maxPrice", maxPrice);

      const res = await fetch(`${API_BASE}?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "An unexpected error occurred.");
        setResults(null);
      } else {
        setResults(data.results);
      }
    } catch (err) {
      setError("Could not connect to the server. Is the backend running?");
      setResults(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, search };
}
