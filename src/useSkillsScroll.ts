import { useCallback, useLayoutEffect, useRef, useState } from "react";

type ScrollGeometry = {
  pinned: boolean;
  height: number;
  step: number;
  top: number;
};

export function useSkillsScroll(count: number, quiet: boolean) {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(0);
  const [selected, setSelected] = useState(0);
  const [keyboardChange, setKeyboardChange] = useState(false);
  const [geometry, setGeometry] = useState<ScrollGeometry>({
    pinned: false,
    height: 0,
    step: 0,
    top: 104,
  });
  const geometryRef = useRef(geometry);

  const select = useCallback(
    (index: number, keyboard = false) => {
      const next = Math.max(0, Math.min(count - 1, index));
      selectedRef.current = next;
      setKeyboardChange(keyboard);
      setSelected(next);

      const track = trackRef.current;
      const current = geometryRef.current;
      if (track && current.pinned) {
        const start =
          track.getBoundingClientRect().top + window.scrollY - current.top;
        window.scrollTo({
          top: start + next * current.step,
          behavior: "instant",
        });
      }
    },
    [count],
  );

  useLayoutEffect(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!track || !frame) return;

    let scrollFrame = 0;
    let positionFrame = 0;

    const updateChapter = () => {
      const current = geometryRef.current;
      if (!current.pinned) return;
      const travelled = current.top - track.getBoundingClientRect().top;
      const next = Math.max(
        0,
        Math.min(count - 1, Math.round(travelled / current.step)),
      );
      if (next === selectedRef.current) return;

      // Reading or following a focused panel link must never hide that focus.
      const focusedPanel = document.getElementById(
        `skill-panel-${selectedRef.current}`,
      );
      if (focusedPanel?.contains(document.activeElement)) return;
      selectedRef.current = next;
      setKeyboardChange(false);
      setSelected(next);
    };

    const scheduleChapter = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateChapter();
      });
    };

    const measure = () => {
      const previous = geometryRef.current;
      const frameBounds = frame.getBoundingClientRect();
      const top =
        Math.ceil(
          document.querySelector(".site-header")?.getBoundingClientRect()
            .height ?? 80,
        ) + 24;
      const height = Math.ceil(frameBounds.height);
      const pinned =
        !quiet &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        window.innerWidth >= 768 &&
        height <= window.innerHeight - top - 24;
      const next: ScrollGeometry = {
        pinned,
        height,
        top,
        step: Math.round(
          Math.max(420, Math.min(720, window.innerHeight * 0.66)),
        ),
      };
      const changed = Object.keys(next).some(
        (key) =>
          next[key as keyof ScrollGeometry] !==
          previous[key as keyof ScrollGeometry],
      );
      if (!changed) return;

      const inView =
        frameBounds.top < window.innerHeight - 100 && frameBounds.bottom > top;
      geometryRef.current = next;
      setGeometry(next);
      cancelAnimationFrame(positionFrame);

      if (
        inView &&
        (previous.pinned !== pinned || (pinned && previous.step !== next.step))
      ) {
        // Keep the current subject in place when pause, zoom or resizing
        // switches the layout between a pinned scene and ordinary tabs.
        positionFrame = requestAnimationFrame(() => {
          const start =
            track.getBoundingClientRect().top + window.scrollY - top;
          window.scrollTo({
            top: start + (pinned ? selectedRef.current * next.step : 0),
            behavior: "instant",
          });
        });
      } else {
        scheduleChapter();
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("scroll", scheduleChapter, { passive: true });
    frame.addEventListener("focusout", scheduleChapter);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scheduleChapter);
      frame.removeEventListener("focusout", scheduleChapter);
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(positionFrame);
    };
  }, [count, quiet]);

  return { trackRef, frameRef, selected, select, keyboardChange, geometry };
}
