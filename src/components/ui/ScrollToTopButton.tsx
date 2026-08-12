import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    onScroll(); // initial
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Clean any lingering hash (rare, but why not)
    const { pathname, search } = window.location;
    window.history.replaceState(null, '', pathname + search);
  };

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={handleClick}
      className={[
        'fixed z-50 right-4 bottom-4 sm:right-6 sm:bottom-6',
        'h-10 w-10 sm:h-11 sm:w-11 rounded-full',
        'bg-background/90 ring-1 ring-border/60 shadow-soft',
        'backdrop-blur supports-[backdrop-filter]:bg-background/70',
        'text-muted-foreground hover:text-foreground hover:ring-foreground/30',
        'transition-all duration-300',
        visible ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-4'
      ].join(' ')}
    >
      <ArrowUp className="mx-auto" size={20} />
    </button>
  );
}
