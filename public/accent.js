// Aplica a cor escolhida antes de a tela aparecer, para não piscar em roxo.
try {
    const color = localStorage.getItem("codly-color");
    if (color) document.documentElement.dataset.color = color;
} catch {}
