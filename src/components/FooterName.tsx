import type { PointerEvent } from 'react';

const NAME = 'Jigisha Kiran Shah';

/** Footer signature: the name in outline, filled where a light falls on it.
 *  The light drifts on its own and follows the pointer when there is one. */
export default function FooterName() {
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.dataset.held = '';
    e.currentTarget.style.setProperty('--spot', `${((e.clientX - box.left) / box.width) * 100}%`);
  };

  return (
    <div
      aria-hidden="true"
      onPointerMove={follow}
      onPointerLeave={(e) => {
        delete e.currentTarget.dataset.held;
        e.currentTarget.style.removeProperty('--spot');
      }}
      className="footer-name mt-10 select-none overflow-hidden"
    >
      <span className="footer-name__outline">{NAME}</span>
      <span className="footer-name__light">{NAME}</span>
    </div>
  );
}
