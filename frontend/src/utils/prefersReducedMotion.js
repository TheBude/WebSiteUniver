// Foydalanuvchi tizimida "harakatni kamaytirish" yoqilgan bo'lsa true qaytaradi.
// Avtomatik aylanadigan bloklar (karusel) shunda o'zi aylanmasligi kerak (WCAG 2.2.2).
export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
