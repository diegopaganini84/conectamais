/* Demonstrações animadas: só o serviço escolhido aparece e se mexe */
function demoServico(titulo){
  const t=titulo.toLowerCase(), box=document.createElement('div'), parado=matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.className='demo';
  const nota=x=>`<small class="nota">${x}</small>`;
  const mini=(img,nome,href)=>`<a class="tela" href="${href}"${href[0]=='#'?'':' target="_blank" rel="noopener"'}><img src="/images/sistemas/${img}-celular.webp" alt="${nome}"><b>${nome}</b></a>`;
  if(t.includes('redes')){
    const posts=[['🍕','Sexta é dia de pizza!','#e4572e,#ffc23d'],['👟','Coleção nova chegou','#1479bd,#7fd1e8'],['💡','Oferta da semana','#5a2394,#d65db1']];
    const feed=posts.concat(posts).map(([e,l,c])=>`<div class="post"><div class="quem"><i></i>Sua Empresa</div><div class="arte" style="background:linear-gradient(135deg,${c})">${e}</div><button type="button" class="curtir" aria-pressed="false">♡ Curtir</button> <span>${l}</span></div>`).join('');
    box.innerHTML=`<div class="abas"><button type="button" data-r="ig" aria-pressed="true">Instagram</button><button type="button" data-r="fb" aria-pressed="false">Facebook</button></div><div class="rede ig"><div class="topo">Instagram</div><div class="rolo"><div>${feed}</div></div></div>${nota('Toque em Curtir. Exemplo ilustrativo.')}`;
    box.onclick=e=>{const b=e.target.closest('button');if(!b)return;
      if(b.dataset.r){box.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b));box.querySelector('.rede').className='rede '+b.dataset.r;box.querySelector('.topo').textContent=b.textContent}
      else{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'♥ Curtido':'♡ Curtir'}};
  }else if(t.includes('vídeo')||t.includes('reels')){
    box.innerHTML=`<div class="reel"><video muted loop playsinline ${parado?'controls':'autoplay'}></video></div><div class="abas"></div>${nota('Toque no vídeo para ligar o som. Também postamos os vídeos que você enviar (não fazemos filmagem).')}`;
    const v=box.querySelector('video'),abas=box.querySelector('.abas');v.onclick=()=>{v.muted=!v.muted;v.play()};
    fetch('content/videos.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{
      const l=(d.itens||[]).filter(x=>x.video_arquivo).sort((a,b)=>/lumi/i.test(b.titulo)-/lumi/i.test(a.titulo));
      l.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x.titulo;
        b.onclick=()=>{v.src=x.video_arquivo;abas.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',y===b));if(!parado)v.play().catch(()=>{})};
        abas.append(b);if(!i)b.click()})}).catch(()=>{});
  }else if(t.includes('visual')){
    box.innerHTML=`<div class="pecas"><figure><div class="cartao"><div>Sua Empresa<small>Seu nome e telefone</small></div><div class="verso">+</div></div><figcaption>Cartões</figcaption></figure>
<figure><div class="adesivo">Sua<br>marca</div><figcaption>Adesivos</figcaption></figure>
<figure class="larga"><svg viewBox="0 0 220 100" role="img" aria-label="Veículo sendo envelopado"><defs><clipPath id="van"><path d="M10 25q0-9 9-9h122q9 0 15 8l24 30 22 7q8 3 8 11v10H10z"/></clipPath></defs><g clip-path="url(#van)"><rect width="220" height="100" fill="#d9d5de"/><g class="envelope"><rect width="220" height="100" fill="#5a2394"/><path d="M0 70Q70 30 220 62V100H0z" fill="#ffc23d"/><text x="22" y="46" fill="#fff" font="800 17px Sora,sans-serif">Sua Empresa</text></g><path d="M145 26l22 28h-22z" fill="#2b3a55"/></g><g fill="#222" stroke="#fff" stroke-width="4"><circle cx="50" cy="83" r="13"/><circle cx="170" cy="83" r="13"/></g></svg><figcaption>Envelopamento de veículos</figcaption></figure></div>${nota('Modelos ilustrativos.')}`;
  }else if(t.includes('site')){
    box.innerHTML=`<label><b>Sua empresa com domínio próprio</b><input placeholder="Digite o nome da sua empresa" maxlength="30"></label><div class="janela"><div class="barra">🔒 <span>www.suaempresa.com.br</span></div><div class="pagina"><strong>Sua Empresa</strong><i></i><i></i><em>Chamar no WhatsApp</em></div></div>${nota('Exemplo. A disponibilidade do domínio é consultada no pedido.')}`;
    box.querySelector('input').oninput=e=>{const n=e.target.value.trim(),d=n.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'');
      box.querySelector('.barra span').textContent=`www.${d||'suaempresa'}.com.br`;box.querySelector('strong').textContent=n||'Sua Empresa'};
  }else if(t.includes('pdv')){
    box.innerHTML=`<div class="telas">${mini('chopp','Choperia','pdv/')}${mini('roupas','Loja de roupas','demos/pdv-loja.html')}</div>${nota('Toque para abrir a demonstração.')}`;
  }else if(t.includes('card')){
    box.innerHTML=`<div class="telas">${mini('pizzaria','Modelo pizzaria','demos/cardapio.html')}</div>${nota('Modelo próprio de cardápio para pizzaria.')}`;
  }else return null;
  return box;
}
