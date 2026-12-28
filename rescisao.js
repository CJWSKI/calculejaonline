// Calculadora de rescisão (usada em várias páginas)
{
  const $ = id => document.getElementById(id);
  watch(() => {
    const tipo = $('tipo').value, s = Math.max(0, num('sal'));
    const dias = Math.min(31, Math.max(0, num('dias'))), anos = Math.max(0, Math.floor(num('anos')));
    const m13 = Math.min(12, Math.max(0, Math.round(num('m13')))), mfer = Math.min(11, Math.max(0, Math.round(num('mfer'))));
    const fgts = Math.max(0, num('fgts'));
    if ($('lav')) $('lav').style.display = (tipo === 'sjc') ? '' : 'none';
    const indenizado = tipo === 'acordo' || (tipo === 'sjc' && (!$('aviso') || $('aviso').value === 'ind'));
    const diasAviso = Math.min(90, 30 + 3 * anos);
    const proj = indenizado ? Math.floor((diasAviso + 15) / 30) : 0;
    const linhas = [];
    linhas.push(['Saldo de salário (' + dias + ' dias)', s / 30 * dias]);
    if (indenizado) {
      const v = s / 30 * diasAviso * (tipo === 'acordo' ? 0.5 : 1);
      linhas.push(['Aviso prévio indenizado (' + diasAviso + ' dias' + (tipo === 'acordo' ? ', metade' : '') + ')', v]);
    }
    if (tipo !== 'jc') linhas.push(['13º proporcional (' + Math.min(12, m13 + proj) + '/12)', s / 12 * Math.min(12, m13 + proj)]);
    if ($('venc').checked) linhas.push(['Férias vencidas + 1/3', s * 4 / 3]);
    if (tipo !== 'jc') linhas.push(['Férias proporcionais + 1/3 (' + Math.min(12, mfer + proj) + '/12)', s / 12 * Math.min(12, mfer + proj) * 4 / 3]);
    if ($('desc') && $('desc').checked && tipo === 'pedido') linhas.push(['Desconto do aviso não cumprido', -s]);
    const multa = tipo === 'sjc' ? fgts * 0.4 : tipo === 'acordo' ? fgts * 0.2 : 0;
    const total = linhas.reduce((a, l) => a + l[1], 0);
    if (multa) linhas.push(['Multa do FGTS (' + (tipo === 'sjc' ? '40%' : '20%') + '), vai para a conta do FGTS', multa]);
    const saque = tipo === 'sjc' ? fgts + multa : tipo === 'acordo' ? (fgts + multa) * 0.8 : 0;
    put('total', brl(total)); put('saque', brl(saque));
    $('tab').innerHTML = linhas.map(l => '<tr><td>' + l[0] + '</td><td>' + brl(l[1]) + '</td></tr>').join('');
    const notas = {
      sjc: indenizado ? 'O aviso indenizado conta ' + proj + (proj === 1 ? ' mês' : ' meses') + ' a mais no 13º e nas férias.' : 'Com aviso trabalhado, os dias do aviso já entram no salário do mês.',
      pedido: 'No pedido de demissão não há multa nem saque do FGTS, e não há seguro-desemprego.',
      acordo: 'No acordo, você saca até 80% do FGTS, mas não tem direito ao seguro-desemprego.',
      jc: 'Na justa causa, você recebe só o saldo de salário e as férias vencidas, se tiver.'
    };
    put('nota', notas[tipo]);
  });
}
