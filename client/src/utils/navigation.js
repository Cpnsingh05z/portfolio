const NAVBAR_OFFSET = 84;

export function scrollToSectionId(id, behavior = 'smooth') {
  if (!id || id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET);
  window.scrollTo({ top, behavior });
  return true;
}
