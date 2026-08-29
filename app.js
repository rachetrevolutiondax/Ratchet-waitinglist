const WAITLIST_ENDPOINT = 'https://formsubmit.co/ajax/Dax@ratchetrevolution.com';

document.querySelectorAll('[data-waitlist-form]').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const email = form.elements.email.value.trim();
    const note = form.querySelector('[data-form-note]');
    const button = form.querySelector('button');
    if (!email) return;

    button.disabled = true;
    button.textContent = 'Saving…';
    if (note) note.className = 'form-note';

    try {
      const response = await fetch(WAITLIST_ENDPOINT, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: JSON.stringify({
          email,
          source: 'Ratchet Revolution landing page',
          _subject: 'New Ratchet Revolution waitlist signup',
          _template: 'table',
          _honey: ''
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error(result.message || 'Unable to join');
      if (note) {
        note.textContent = "You're on the list. We'll be in touch.";
        note.classList.add('success');
      }
      form.reset();
    } catch (error) {
      if (note) {
        note.textContent = 'Something went wrong. Please try again.';
        note.classList.add('error');
      }
    } finally {
      button.disabled = false;
      button.innerHTML = 'Request access <span>→</span>';
    }
  });
});

const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
}, {threshold: .12});
document.querySelectorAll('.steps article,.audience-grid article,.answer-card').forEach(el => reveal.observe(el));
