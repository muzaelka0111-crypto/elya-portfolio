import {useEffect, useRef, useState} from 'react';

interface ServiceVideoProps {
  name: 'laptop' | 'tablet' | 'hero' | 'process' | 'contact';
  className?: string;
  /** Soften the edges into the card colour. */
  blend?: boolean;
  videoClassName?: string;
}

/**
 * Decorative looping character video. The file is requested only when the card
 * is close to the screen, plays only while visible, and stays a still picture
 * when the visitor prefers reduced motion.
 */
export function ServiceVideo({name, className = '', blend = true, videoClassName = ''}: ServiceVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [still, setStill] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const base = `${import.meta.env.BASE_URL}assets/video/${name}`;

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const load = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      {rootMargin: '400px 0px'},
    );
    const play = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.2,
    });
    load.observe(node);
    play.observe(node);
    return () => {
      load.disconnect();
      play.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!near || still) {
      video.pause();
      return;
    }
    if (!video.getAttribute('src')) video.src = `${base}.mp4`;
    if (onScreen) {
      // Autoplay can be refused (for example in battery saver); the poster stays.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [near, onScreen, still, base]);

  return (
    <div className={`${blend ? 'video-blend ' : ''}shrink-0 ${className}`}>
      <video
        ref={ref}
        poster={`${base}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        width={540}
        height={960}
        className={`block w-full aspect-[9/16] object-cover ${videoClassName}`}
      />
    </div>
  );
}
