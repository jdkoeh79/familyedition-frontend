/* =============================================================================
   Family Edition — Shared Scripts
   Referenced by all pages under familyedition.co.
   Page-specific scripts live in each page's own <script> block.
   ============================================================================= */

/* MOBILE NAV TOGGLE */
function toggleMobileNav() {
  document.querySelector('.nav-links').classList.toggle('open');
}
document.addEventListener('DOMContentLoaded', function() {
  const burger = document.getElementById('nav-burger');
  if (burger) burger.addEventListener('click', toggleMobileNav);
});

document.addEventListener('click', function(e) {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks && navLinks.classList.contains('open') && (!e.target.closest('.nav') || e.target.closest('.nav-link'))) {
    navLinks.classList.remove('open');
  }
});

/* SCROLL HINT (chevron) */
const scrollHint = document.querySelector('.scroll-hint');
function updateScrollHint() {
  if (!scrollHint) return;
  const rect = scrollHint.getBoundingClientRect();
  const fitsAtTop = (rect.bottom + window.scrollY) <= window.innerHeight;
  scrollHint.style.opacity = (window.scrollY > 50 || !fitsAtTop) ? '0' : '0.4';
}
window.addEventListener('scroll', updateScrollHint, { passive: true });
window.addEventListener('resize', updateScrollHint);
updateScrollHint();
