import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = ({ href }: { href: string }) => {
  // The first screen has its own WhatsApp button; float in only after it.
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={href}
      data-cta="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-8 right-4 md:right-8 z-40 hidden md:flex items-center gap-2.5 px-5 py-3 bg-whatsapp rounded-full shadow-lg hover:bg-whatsapp-dark transition-[transform,opacity,visibility,background-color] duration-200 ease-out ${
        show ? 'opacity-100 visible' : 'opacity-0 invisible translate-y-3'
      }`}
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={22} className="fill-current relative z-10" aria-hidden="true" />
      <span className="font-bold whitespace-nowrap relative z-10 text-sm">Chat on WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
