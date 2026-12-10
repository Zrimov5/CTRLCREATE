export function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** Odpre e-poštni odjemalec z že izpolnjenim sporočilom. Deluje brez strežnika. */
export function openMail(to: string, subject: string, body: string) {
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
}

/**
 * Preprosta validacija obrazca: polja z atributom required morajo biti izpolnjena,
 * e-poštna polja pa veljavna. Vrne true, če je vse v redu.
 */
export function validateForm(form: HTMLFormElement, errEl: HTMLElement, errText: HTMLElement): boolean {
  errEl.classList.remove('is-visible');
  let firstBad: HTMLElement | null = null;
  let message = '';

  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select').forEach((el) => {
    el.removeAttribute('aria-invalid');
    if (firstBad) return;
    if (el instanceof HTMLInputElement && el.type === 'checkbox') {
      if (el.required && !el.checked) {
        firstBad = el;
        message = 'Prosimo, potrdi soglasje.';
      }
      return;
    }
    const v = el.value.trim();
    if (el.required && !v) {
      firstBad = el;
      message = 'Izpolni vsa obvezna polja.';
    } else if (el instanceof HTMLInputElement && el.type === 'email' && v && !validateEmail(v)) {
      firstBad = el;
      message = 'Vpiši veljaven e-poštni naslov.';
    }
  });

  if (firstBad) {
    (firstBad as HTMLElement).setAttribute('aria-invalid', 'true');
    (firstBad as HTMLElement).focus();
    errText.textContent = message;
    errEl.classList.add('is-visible');
    return false;
  }
  return true;
}
