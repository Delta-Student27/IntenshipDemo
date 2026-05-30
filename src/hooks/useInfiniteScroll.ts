import {
  useEffect,
  useRef,
} from "react";

export default function useInfiniteScroll(
  callback: () => void
) {
  const observerRef =
    useRef<HTMLDivElement | null>(
      null
    );

  useEffect(() => {
    const observer =
      new IntersectionObserver(
        (entries) => {
          if (
            entries[0]
              ?.isIntersecting
          ) {
            callback();
          }
        },
        {
          threshold: 1,
        }
      );

    if (
      observerRef.current
    ) {
      observer.observe(
        observerRef.current
      );
    }

    return () => {
      observer.disconnect();
    };
  }, [callback]);

  return observerRef;
}