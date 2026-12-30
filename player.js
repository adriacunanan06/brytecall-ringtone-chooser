const selected = () => ['internal', 'external'].map(name => {
  const choice = document.querySelector(`input[name="${name}"]:checked`);
  return `${name[0].toUpperCase() + name.slice(1)}: ${choice?.value || 'not chosen'}`;
}).join('\n');

document.querySelectorAll('input').forEach(input => {
  input.addEventListener('change', () => {
    document.querySelector('#selection').textContent = selected();
  });
});

document.querySelectorAll('audio').forEach(audio => {
  audio.addEventListener('play', () => {
    document.querySelectorAll('audio').forEach(other => {
      if (audio !== other) other.pause();
    });
  });
});

document.querySelector('#copy').addEventListener('click', async () => {
  const button = document.querySelector('#copy');
  try {
    await navigator.clipboard.writeText(selected());
    button.textContent = 'Copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('#selection'));
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = 'Select and copy the choices';
  }
});
