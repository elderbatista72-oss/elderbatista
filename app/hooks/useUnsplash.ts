"use client";

import { useState, useCallback, useRef } from "react";

interface UnsplashImage {
  url: string;
  description: string;
  author: string;
}

interface UseUnsplashReturn {
  searchImage: (query: string) => Promise<UnsplashImage | null>;
  searchImages: (queries: string[]) => Promise<UnsplashImage[]>;
  isLoading: boolean;
  error: string | null;
  rateLimitReset: Date | null;
  requestsRemaining: number;
}

const RATE_LIMIT_REQUESTS = 50;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

const cache = new Map<string, UnsplashImage>();

export function useUnsplash(): UseUnsplashReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rateLimitReset, setRateLimitReset] = useState<Date | null>(null);
  const [requestsRemaining, setRequestsRemaining] = useState(RATE_LIMIT_REQUESTS);
  
  const requestCountRef = useRef(0);
  const windowStartRef = useRef(Date.now());

  const checkRateLimit = useCallback((): boolean => {
    const now = Date.now();
    
    if (now - windowStartRef.current > RATE_LIMIT_WINDOW_MS) {
      windowStartRef.current = now;
      requestCountRef.current = 0;
      setRateLimitReset(null);
      setRequestsRemaining(RATE_LIMIT_REQUESTS);
    }

    if (requestCountRef.current >= RATE_LIMIT_REQUESTS) {
      const resetTime = new Date(windowStartRef.current + RATE_LIMIT_WINDOW_MS);
      setRateLimitReset(resetTime);
      return false;
    }

    return true;
  }, []);

  const searchImage = useCallback(async (query: string): Promise<UnsplashImage | null> => {
    const normalizedQuery = query.toLowerCase().trim();

    if (cache.has(normalizedQuery)) {
      return cache.get(normalizedQuery) || null;
    }

    if (!checkRateLimit()) {
      const resetTime = new Date(windowStartRef.current + RATE_LIMIT_WINDOW_MS);
      setRateLimitReset(resetTime);
      setError(`Limite de requisições atingido. Tente novamente em ${getTimeUntilReset(resetTime)}`);
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const apiKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;
      
      if (!apiKey) {
        setError("API key do Unsplash não configurada");
        return null;
      }

      const searchQuery = `${normalizedQuery} vector illustration`;
      
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(searchQuery)}&per_page=1&orientation=squarish&content_filter=high`,
        {
          headers: {
            Authorization: `Client-ID ${apiKey}`,
          },
        }
      );

      requestCountRef.current++;
      setRequestsRemaining(RATE_LIMIT_REQUESTS - requestCountRef.current);

      if (response.status === 403 || response.status === 429) {
        const resetTime = new Date(windowStartRef.current + RATE_LIMIT_WINDOW_MS);
        setRateLimitReset(resetTime);
        setError(`Limite de requisições atingido. Tente novamente em ${getTimeUntilReset(resetTime)}`);
        return null;
      }

      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status}`);
      }

      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        setError(`Nenhuma imagem encontrada para "${normalizedQuery}"`);
        return null;
      }

      const result = data.results[0];
      const imageData: UnsplashImage = {
        url: result.urls.regular,
        description: normalizedQuery,
        author: result.user.name,
      };

      cache.set(normalizedQuery, imageData);
      
      return imageData;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao buscar imagem";
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [checkRateLimit]);

  const searchImages = useCallback(async (queries: string[]): Promise<UnsplashImage[]> => {
    if (!checkRateLimit()) {
      const resetTime = new Date(windowStartRef.current + RATE_LIMIT_WINDOW_MS);
      setRateLimitReset(resetTime);
      setError(`Limite de requisições atingido. Tente novamente em ${getTimeUntilReset(resetTime)}`);
      return [];
    }

    setIsLoading(true);
    setError(null);

    try {
      const apiKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;
      
      if (!apiKey) {
        setError("API key do Unsplash não configurada");
        return [];
      }

      const results: UnsplashImage[] = [];
      const seen = new Set<string>();
      const uniqueQueries: string[] = [];
      for (const q of queries) {
        const normalized = q.toLowerCase().trim();
        if (!seen.has(normalized)) {
          seen.add(normalized);
          uniqueQueries.push(normalized);
        }
      }

      for (const query of uniqueQueries) {
        if (cache.has(query)) {
          const cached = cache.get(query);
          if (cached) results.push(cached);
          continue;
        }

        const searchQuery = `${query} object`;
        
        const response = await fetch(
          `https://api.unsplash.com/search/photos?query=${encodeURIComponent(searchQuery)}&per_page=1&orientation=squarish&content_filter=high`,
          {
            headers: {
              Authorization: `Client-ID ${apiKey}`,
            },
          }
        );

        requestCountRef.current++;
        setRequestsRemaining(RATE_LIMIT_REQUESTS - requestCountRef.current);

        if (response.status === 403 || response.status === 429) {
          const resetTime = new Date(windowStartRef.current + RATE_LIMIT_WINDOW_MS);
          setRateLimitReset(resetTime);
          setError(`Limite de requisições atingido. Tente novamente em ${getTimeUntilReset(resetTime)}`);
          break;
        }

        if (!response.ok) {
          continue;
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
          continue;
        }

        const result = data.results[0];
        const imageData: UnsplashImage = {
          url: result.urls.regular,
          description: query,
          author: result.user.name,
        };

        cache.set(query, imageData);
        results.push(imageData);
      }
      
      return results;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao buscar imagens";
      setError(message);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [checkRateLimit]);

  return {
    searchImage,
    searchImages,
    isLoading,
    error,
    rateLimitReset,
    requestsRemaining,
  };
}

function getTimeUntilReset(resetTime: Date): string {
  const now = new Date();
  const diff = resetTime.getTime() - now.getTime();
  
  if (diff <= 0) return "agora";
  
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  
  if (minutes > 0) {
    return `${minutes} minutos e ${seconds} segundos`;
  }
  return `${seconds} segundos`;
}
