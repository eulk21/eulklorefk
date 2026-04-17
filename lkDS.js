function verificarQuiz() {
    let pontos = 0;

   
    if (document.getElementById('correta1').checked) { pontos++; }
    if (document.getElementById('correta2').checked) { pontos++; }
    if (document.getElementById('correta3').checked) { pontos++; }
    if (document.getElementById('correta4').checked) { pontos++; }
    if (document.getElementById('correta5').checked) { pontos++; }
    if (document.getElementById('correta6').checked) { pontos++; }
    if (document.getElementById('correta7').checked) { pontos++; }
    if (document.getElementById('correta8').checked) { pontos++; }
    if (document.getElementById('correta9').checked) { pontos++; }
    if (document.getElementById('correta10').checked) { pontos++; }
    if (document.getElementById('correta11').checked) { pontos++; }

  
    alert("Você acertou " + pontos + " de 11 questões!");
}