import React, { useEffect } from 'react';

const BOOKING_URL =
  'https://book.housecallpro.com/book/Emerald-Clean/96b3661870914c468bc88ba701b3de56?v2=true';
const SCRIPT_SRC =
  'https://online-booking.housecallpro.com/script.js?token=96b3661870914c468bc88ba701b3de56&orgName=Emerald-Clean';

// Carga el widget una sola vez, cuando ya existe document.body
const loadHCPScript = () => {
  if (document.querySelector('script[data-hcp-booking]')) return;
  const script = document.createElement('script');
  script.src = SCRIPT_SRC;
  script.async = true;
  script.setAttribute('data-hcp-booking', 'true');
  document.body.appendChild(script);
};

const BookNowButton = ({ children = 'Book Now', className = '', onClick }) => {
  useEffect(() => {
    loadHCPScript();
  }, []);

  const handleClick = (e) => {
    if (onClick) onClick(e);
    // Si el widget ya cargó, abre el modal; si no, el enlace abre la página de reservas
    if (window.HCPWidget && window.HCPWidget.openModal) {
      e.preventDefault();
      window.HCPWidget.openModal();
    }
  };

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
};

export default BookNowButton;