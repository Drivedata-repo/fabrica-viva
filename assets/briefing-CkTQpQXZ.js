import{n as e,p as t,pt as n}from"./she-w3v3TCu8.js";import{U as r,W as i}from"./demo-8TAoH7qZ.js";var a=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),o={Crítico:`#d93b2e`,Alto:`#e8712c`,Médio:`#c99312`,Baixo:`#2e9a63`};function s(e=new Date){let t=Number(new Intl.DateTimeFormat(`pt-BR`,{timeZone:`America/Sao_Paulo`,hour:`2-digit`,hour12:!1}).format(e));return t>=6&&t<14?`1º turno`:t>=14&&t<22?`2º turno`:`3º turno`}function c({lista:c,chovendo:l,previsao:u,analise:d}){let f=new URL(`./marca/logo-blue.png`,window.location.href).href,p=`<img src="${new URL(`./marca/mascote.svg`,window.location.href).href}" alt="" width="48" height="64" style="object-fit:contain">`,m=e.filter(t),h=[`Crítico`,`Alto`,`Médio`,`Baixo`].map(e=>[e,c.filter(t=>t.nivel===e).length]),g=l?`Chovendo agora`:u?`Chuva prevista ${u.quando} (${u.probabilidade}%, ${u.total48} mm em 48 h)`:`Sem chuva prevista nas próximas 48 h`,_=c.slice(0,5),v=c.some(e=>e.pontosHoje!==void 0),y=[`vermelho`,`amarelo`,`verde`].map(e=>`<span class="farol"><i style="background:${r[e]}"></i><b>${c.filter(t=>t.farol===e).length}</b> ${e}</span>`).join(``),b=_.map((e,t)=>`<li style="border-left:6px solid ${o[e.nivel]}"><div class="topo"><b><i class="luz" style="background:${r[e.farol]}"></i>${t+1}. ${a(e.nome)}</b><span class="nivel" style="background:${o[e.nivel]}">${e.nivel} · ${e.pontos}${v&&e.pontosHoje!==void 0?` (hoje ${e.pontosHoje})`:``}</span></div>
<ul>${e.fatores.slice(0,4).map(e=>`<li><b>${a(i[e.familia])}:</b> ${a(e.texto)}${e.evidencias[0]?`<br><span class="ev">${a(e.evidencias.slice(0,2).join(` · `))}</span>`:``}</li>`).join(``)}</ul></li>`).join(``),x=d?.ok&&d.texto?`<section class="agente"><div class="cab">${p}<div><h2>Análise do agente de SHE</h2><p class="mini">Gerada às ${new Date(d.geradoEm).toLocaleTimeString(`pt-BR`,{hour:`2-digit`,minute:`2-digit`})} sobre o ranking abaixo. Confira os registros antes de agir.</p></div></div>
<p>${a(d.texto)}</p><ol>${d.destaques.map(e=>`<li><b>${a(e.local)}</b>: ${a(e.porque)}<br><span class="acao">Ação: ${a(e.acao)}</span></li>`).join(``)}</ol></section>`:`<section class="agente vazio"><div class="cab">${p}<div><h2>Análise do agente de SHE</h2><p class="mini">Clique em "Analisar o dia" na aba Riscos para a análise entrar aqui.</p></div></div></section>`,S=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Briefing de SHE · ${n} · ${s()}</title>
<style>
  *{box-sizing:border-box} body{font-family:'Segoe UI',Arial,sans-serif;color:#0e1a2b;margin:0;padding:28px 34px;background:#fff}
  header{display:flex;align-items:center;gap:18px;border-bottom:4px solid #0b7a66;padding-bottom:12px;margin-bottom:16px}
  header img{height:40px} h1{margin:0;font-size:24px;color:#0b7a66} header p{margin:2px 0 0;color:#4a5a70;font-size:13px}
  .barra{display:grid;grid-template-columns:repeat(4,1fr) 2fr;gap:10px;margin-bottom:16px}
  .barra div{border:1px solid #d5dfeb;border-radius:10px;padding:8px 12px} .barra b{display:block;font-size:26px} .barra span{font-size:12px;color:#4a5a70}
  .agente{border:2px solid #b98cff;background:#f8f3ff;border-radius:14px;padding:12px 16px;margin-bottom:16px}
  .agente .cab{display:flex;align-items:center;gap:12px} .agente h2{margin:0;font-size:17px;color:#5b2bb5} .mini{margin:2px 0 0;font-size:11px;color:#6a5a8a}
  .agente p{font-size:14px;line-height:1.45} .agente ol{margin:0;padding-left:20px;font-size:13px} .agente li{margin-bottom:6px} .acao{color:#0b7a66;font-weight:600}
  h3{font-size:15px;margin:0 0 8px;color:#0b7a66}
  ol.riscos{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:10px}
  ol.riscos>li{border:1px solid #d5dfeb;border-radius:10px;padding:10px 12px;break-inside:avoid}
  .topo{display:flex;justify-content:space-between;gap:8px;align-items:center} .nivel{color:#fff;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700;white-space:nowrap}
  ol.riscos ul{margin:6px 0 0;padding-left:16px;font-size:12.5px} .ev{color:#5a6a80;font-size:11.5px}
  footer{margin-top:14px;font-size:11px;color:#6a7a90}
  .faroes{display:flex;gap:16px;align-items:center;margin:-6px 0 14px;font-size:13px} .farol i,.luz{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;vertical-align:-1px;box-shadow:0 0 6px rgba(0,0,0,.25)} .farol b{font-size:16px}
  .botoes{position:fixed;top:14px;right:16px;display:flex;gap:8px} .botoes button{border:0;border-radius:8px;padding:8px 14px;font-weight:600;background:#0b7a66;color:#fff;cursor:pointer}
  @media print{.botoes{display:none} body{padding:14px}}
</style></head><body>
<div class="botoes"><button onclick="window.print()">Imprimir ou salvar PDF</button><button onclick="document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()">Tela cheia (TV)</button></div>
<header><img src="${f}" alt="Serra Azul"><div><h1>Briefing de SHE · ${s()}</h1><p>Vale Verde (MG) · ${n} · ${a(g)} · ${m.length} goteiras abertas no SAP</p></div></header>
<div class="barra">${h.map(([e,t])=>`<div><b style="color:${o[e]}">${t}</b><span>locais em ${e.toLowerCase()}</span></div>`).join(``)}<div><b style="color:#0b7a66">${c.length}</b><span>locais com fator de risco no ranking de hoje</span></div></div>
<div class="faroes"><b>${v?`Farol dos próximos 7 dias:`:`Farol de hoje:`}</b>${y}</div>
${x}
<h3>${v?`Os 5 riscos para antecipar nesta semana`:`Os 5 riscos para atacar primeiro`}</h3>
<ol class="riscos">${b||`<li>Nenhum local com fator de risco.</li>`}</ol>
<footer>Dados de demonstração: empresa e registros fictícios. Ranking por regra.${v?` Projeção de 7 dias: datas de meta e prazo do Portal SHE e do SAP, chance de ocorrência pela taxa histórica de cada local e previsão de chuva; não é certeza.`:``}</footer>
</body></html>`,C=window.open(``,`_blank`);C&&(C.document.open(),C.document.write(S),C.document.close())}export{c as abrirBriefing};