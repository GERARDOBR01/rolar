const boton = document.getElementById('compartir');
boton.hidden = false;
boton.addEventListener('click', async () => {
  const datos = { title: 'Rolar', text: 'Tu gym no sabe que peleas. Rolar sí.', url: 'https://gerardobr01.github.io/rolar/' };
  try {
    if (navigator.share) return await navigator.share(datos);
    await navigator.clipboard.writeText(datos.url);
    boton.textContent = 'Enlace copiado';
  } catch (err) {
    if (err.name !== 'AbortError') boton.textContent = 'gerardobr01.github.io/rolar';
  }
});
