'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type RefObject } from 'react';

/**
 * A plugin tile that can be picked up and dropped anywhere inside the hero.
 *
 * A drag must never count as a click, or letting go of a card would open its
 * link. The child gets a click-capture handler that swallows the click that
 * ends a drag. Dragging is a mouse and trackpad thing only: on touch screens it
 * would fight with scrolling the page, so there the tiles are plain links.
 */
export default function DraggableTile({
  bounds,
  children,
}: {
  bounds: RefObject<HTMLElement>;
  children: (onClickCapture: (e: MouseEvent) => void) => ReactNode;
}) {
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  const dragged = useRef(false);

  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches);
  }, []);

  const swallow = (e: MouseEvent) => {
    if (dragged.current) {
      e.preventDefault();
      e.stopPropagation();
      dragged.current = false;
    }
  };

  if (!fine) return <li>{children(swallow)}</li>;

  return (
    <motion.li
      drag
      dragConstraints={bounds}
      // No momentum and no stretch: a card stays exactly where it is let go.
      dragElastic={0}
      dragMomentum={false}
      onDragStart={() => {
        dragged.current = true;
      }}
      whileDrag={{ scale: 1.04, rotate: reduce ? 0 : -1.5, zIndex: 30, cursor: 'grabbing' }}
      className="relative cursor-grab touch-none"
    >
      {children(swallow)}
    </motion.li>
  );
}
