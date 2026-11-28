const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inl=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>');
const col=p=>'var(--'+(p&&p!=='none'?p:'none')+')';
const dag=o=>o&&o.v?'<sup class="acc" style="color:var(--P3)">†</sup>':'';

function mdLite(src){
  const L=src.split('\n'),out=[];let k=0;
  while(k<L.length){const l=L[k];
    const h=l.match(/^(#{1,6}) (.*)$/);if(h){out.push('<h'+h[1].length+'>'+inl(h[2])+'</h'+h[1].length+'>');k++;continue}
    if(l.startsWith('|')){const rows=[];while(k<L.length&&L[k].startsWith('|'))rows.push(L[k++]);const cells=r=>r.replace(/^\||\|$/g,'').split('|').map(c=>c.trim());const b=rows.filter((r,j)=>j!==1);
      out.push('<div class="scroll"><table><thead><tr>'+cells(b[0]).map(c=>'<th>'+inl(c)+'</th>').join('')+'</tr></thead><tbody>'+b.slice(1).map(r=>'<tr>'+cells(r).map(c=>'<td>'+inl(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');continue}
    if(/^\s*([-*]|\d+\.) /.test(l)){const it=[];while(k<L.length&&/^\s*([-*]|\d+\.) /.test(L[k]))it.push(L[k++].replace(/^\s*([-*]|\d+\.) /,''));out.push('<ul>'+it.map(x=>'<li>'+inl(x)+'</li>').join('')+'</ul>');continue}
    if(!l.trim()){k++;continue}
    const buf=[];while(k<L.length&&L[k].trim()&&!/^(#|\||\s*([-*]|\d+\.) )/.test(L[k]))buf.push(L[k++]);out.push('<p>'+inl(buf.join(' '))+'</p>');}
  return out.join('');
}

/* ---------- infographic renderers: each returns HTML for a box of w x h ---------- */
const V={};
V.steps=(o,w,h)=>{const n=o.items.length,g=14,cw=(w-g*(n-1))/n;
  return o.items.map((it,i)=>{const hh=Math.round(h*(0.38+0.62*(i+1)/n)),on=i===o.hi;
    return `<div style="position:absolute;left:${i*(cw+g)}px;bottom:0;width:${cw}px;height:${hh}px;border-radius:14px 14px 4px 4px;padding:18px 20px;background:${on?'var(--a)':'var(--panel)'};color:${on?'#0a0c10':'var(--ink)'};border:1px solid ${on?'transparent':'var(--line)'}">
    <div style="font:600 14px Inter;opacity:.75">${esc(it.e||'')}</div><div style="font:700 ${cw<180?(on?26:22):(on?34:28)}px/1.05 Outfit;margin:6px 0 8px">${esc(it.t)}</div><div style="font-size:16px;line-height:1.35;opacity:.85">${esc(it.s)}</div></div>`}).join('')};
V.timeline=(o,w,h)=>{const t0=+new Date(o.start),t1=+new Date(o.end),pad=60,X=d=>pad+(+new Date(d)-t0)/(t1-t0)*(w-2*pad),y=h/2;
  const lv=[-150,150,-70,70];let s=`<div style="position:absolute;left:0;right:0;top:${y-2}px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--line),#566079)"></div>`;
  [1,8,15,22,29].forEach(d=>{const x=X(`2026-11-${String(d).padStart(2,'0')}`);s+=`<div class="lbl" style="position:absolute;left:${x-30}px;width:60px;text-align:center;top:${y+10}px;font-size:13px">Nov ${d}</div>`});
  o.items.forEach((it,i)=>{const x=X(it.d),dy=lv[i%4],top=dy<0?y+dy-28:y+dy-6;
    s+=`<div style="position:absolute;left:${x-1}px;width:2px;top:${Math.min(y,y+dy)}px;height:${Math.abs(dy)}px;background:${col(it.p)};opacity:.6"></div>
    <div style="position:absolute;left:${x-8}px;top:${y-8}px;width:16px;height:16px;border-radius:50%;background:${col(it.p)};box-shadow:0 0 0 4px var(--stage)"></div>
    <div style="position:absolute;left:${x-95}px;width:190px;top:${top}px;text-align:center"><div style="font:700 15px Inter;color:${col(it.p)}">${new Date(it.d).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})}</div><div style="font-size:15px;line-height:1.25">${esc(it.t)}</div></div>`});
  return s};
V.pillars=(o,w,h)=>{const top=o.cols.map(c=>`<div style="flex:1;border-radius:16px;padding:20px 22px;background:linear-gradient(180deg,color-mix(in srgb,${col(c.p)} 22%,var(--panel)),var(--panel));border-top:5px solid ${col(c.p)}">
  <div style="font:800 40px Outfit;color:${col(c.p)};line-height:1">${c.n}</div><div style="font:700 25px/1.15 Outfit;margin:8px 0 12px">${esc(c.t)}</div>${c.v.map(v=>`<div class="chip" style="margin-top:6px;background:rgba(0,0,0,.25)">${esc(v)}</div>`).join('')}</div>`).join('');
  const b=o.base;return `<div class="row" style="height:${h-104}px">${top}</div><div style="margin-top:14px;height:90px;border-radius:16px;background:color-mix(in srgb,${col(b.p)} 18%,var(--panel));border:1px solid ${col(b.p)};display:flex;align-items:center;gap:22px;padding:0 24px">
  <div style="font:800 40px Outfit;color:${col(b.p)}">${b.n}</div><div style="font:700 24px Outfit;flex:0 0 auto">${esc(b.t)}</div><div class="row" style="flex:1;justify-content:flex-end">${b.v.map(v=>`<div class="chip" style="background:rgba(0,0,0,.25)">${esc(v)}</div>`).join('')}</div></div>`};
V.stats=(o,w,h)=>{const one=o.cols===1,n=o.items.length;
  return `<div style="display:grid;grid-template-columns:repeat(${one?1:n},minmax(0,1fr));grid-auto-rows:1fr;gap:16px;height:100%">${o.items.map(it=>{
    const ring=it.pct?`<svg width="${one?120:96}" height="${one?120:96}" viewBox="0 0 100 100" style="flex:0 0 auto"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--panel2)" stroke-width="10"/><circle cx="50" cy="50" r="42" fill="none" stroke="${col(it.p)}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${2.639*it.pct} 264" transform="rotate(-90 50 50)"/></svg>`:'';
    return `<div style="border-radius:16px;background:var(--panel);border-top:4px solid ${col(it.p)};padding:${one?'16px 22px':'26px 24px'};display:flex;${one?'align-items:center;gap:22px':'flex-direction:column;justify-content:center;gap:22px'}">
    ${one?ring:''}<div><div class="big" style="font-size:${one?60:Math.round((n>3?64:80)*Math.min(1,6/String(it.n).length))}px;color:${col(it.p)}">${esc(it.n)}${dag(it)}</div><div style="font-size:${one?18:19}px;line-height:1.35;margin-top:10px;color:#cfd5e1">${esc(it.l)}</div></div>${!one&&ring?ring:''}</div>`}).join('')}</div>`};
V.dual=(o,w,h)=>{const side=(s,al)=>`<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px;align-items:${al}"><div style="font:700 22px Outfit;color:var(--a);margin-bottom:4px">${esc(s.t)}</div>${s.i.map(x=>`<div class="chip">${esc(x)}</div>`).join('')}</div>`;
  return `<div style="display:flex;height:100%;align-items:center;gap:22px">${side(o.left,'flex-end')}<div style="flex:0 0 200px;height:200px;border-radius:50%;display:grid;place-items:center;text-align:center;font:700 26px/1.1 Outfit;background:radial-gradient(circle,color-mix(in srgb,var(--a) 55%,transparent),color-mix(in srgb,var(--a) 12%,transparent));box-shadow:0 0 0 10px color-mix(in srgb,var(--a) 14%,transparent),0 0 0 26px color-mix(in srgb,var(--a) 6%,transparent)">${esc(o.core)}</div>${side(o.right,'flex-start')}</div>`};
V.hub=(o,w,h)=>{const n=o.i.length,cx=w/2,cy=h/2,rx=w/2-90,ry=h/2-40,a=col(o.p);let lines='',nodes='';
  o.i.forEach((it,k)=>{const t=-Math.PI/2+k*2*Math.PI/n,x=cx+rx*Math.cos(t),y=cy+ry*Math.sin(t);lines+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${a}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 6"/>`;
    nodes+=`<div class="chip" style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);white-space:nowrap;border-color:color-mix(in srgb,${a} 45%,var(--line))">${esc(it.t)}</div>`});
  return `<svg class="fill" width="${w}" height="${h}">${lines}</svg>${nodes}<div style="position:absolute;left:${cx-90}px;top:${cy-90}px;width:180px;height:180px;border-radius:50%;display:grid;place-content:center;text-align:center;background:radial-gradient(circle,color-mix(in srgb,${a} 50%,transparent),color-mix(in srgb,${a} 10%,transparent));box-shadow:0 0 0 12px color-mix(in srgb,${a} 10%,transparent)"><div style="font:700 24px/1.1 Outfit">${esc(o.core)}</div><div class="lbl" style="color:#e6e9ef">${esc(o.sub||'')}</div></div>`};
V.units=(o,w,h)=>{const cols=10,g=8,sz=Math.min((w-g*(cols-1))/cols,(h-150)/Math.ceil(o.n/cols)-g);
  let s=`<div style="display:flex;align-items:baseline;gap:14px;margin-bottom:16px"><div class="big acc" style="font-size:80px">${o.n}</div><div style="font-size:19px;color:#cfd5e1;max-width:360px">${esc(o.label)}</div></div><div style="display:grid;grid-template-columns:repeat(${cols},${sz}px);gap:${g}px">`;
  for(let k=0;k<o.n;k++){const hi=o.hi.find(x=>x.k===k);s+=`<div style="height:${sz}px;border-radius:7px;background:${hi?'var(--a)':'var(--panel2)'};display:grid;place-items:center;font:700 14px Inter;color:#0a0c10">${hi?k+1:''}</div>`}
  return s+`</div><div class="row" style="flex-wrap:wrap;margin-top:14px;gap:8px 18px">${o.hi.map(x=>`<span style="font-size:15px"><b class="acc">${x.k+1}</b> ${esc(x.t)}</span>`).join('')}<span class="lbl">+ ${o.n-o.hi.length} more</span></div>`};
V.flow=(o,w,h)=>{const n=o.lanes.length;
  return `<div style="display:flex;height:100%;align-items:center;gap:0">${o.lanes.map((l,i)=>`<div style="flex:${l.hi?1.15:1};min-height:62%;display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:16px;${l.hi?'background:color-mix(in srgb,var(--a) 16%,var(--panel));border:2px solid var(--a)':'background:var(--panel);border:1px solid var(--line)'}">
    <div style="font:700 21px Outfit;color:${l.hi?'var(--a)':'var(--ink)'};margin-bottom:4px">${esc(l.t)}</div>${l.i.map(x=>`<div class="chip" style="background:rgba(0,0,0,.22);font-size:${n>3?15:16}px">${esc(x)}</div>`).join('')}</div>${i<n-1?`<div style="flex:0 0 44px;display:grid;place-items:center"><svg width="36" height="24" viewBox="0 0 36 24"><path d="M2 12h28M22 4l8 8-8 8" fill="none" stroke="var(--a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`:''}`).join('')}</div>`};
V.cycle=(o,w,h)=>{const n=o.items.length,half=Math.ceil(n/2),r=70,x0=150,x1=w-150,yT=130,yB=h-120,a=col(o.p);
  const pos=k=>k<half?[x0+(x1-x0)*k/(half-1),yT]:[x1-(x1-x0)*(k-half)/(n-half-1),yB];
  let s=`<svg class="fill" width="${w}" height="${h}"><defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${a}"/></marker></defs>
  <path d="M${x0} ${yT}H${x1}A${(yB-yT)/2} ${(yB-yT)/2} 0 0 1 ${x1} ${yB}H${x0}A${(yB-yT)/2} ${(yB-yT)/2} 0 0 1 ${x0} ${yT}" fill="none" stroke="${a}" stroke-opacity=".45" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
  <path d="M${(x0+x1)/2+40} ${yT}h30M${(x0+x1)/2-40} ${yB}h-30" stroke="${a}" stroke-width="4" marker-end="url(#ah)"/></svg>
  <div style="position:absolute;left:${x0+60}px;right:${w-x1+60}px;top:${yT+46}px;bottom:${h-yB+46}px;display:grid;place-items:center;text-align:center;font:700 26px Outfit;color:var(--dim)">${esc(o.core)}</div>`;
  o.items.forEach((it,k)=>{const[x,y]=pos(k),up=k<half;s+=`<div style="position:absolute;left:${x-24}px;top:${y-24}px;width:48px;height:48px;border-radius:50%;background:${a};color:#0a0c10;display:grid;place-items:center;font:800 20px Outfit;box-shadow:0 0 0 8px var(--stage)">${k+1}</div>
    <div style="position:absolute;left:${x-120}px;width:240px;text-align:center;${up?`bottom:${h-y+34}px`:`top:${y+34}px`}"><div style="font:700 26px Outfit">${esc(it.t)}</div><div style="font-size:15px;color:#cfd5e1;line-height:1.3">${esc(it.s)}</div></div>`});
  return s};
V.idcard=(o,w,h)=>`<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-2deg);width:${Math.min(520,w-20)}px;border-radius:22px;overflow:hidden;background:#f6f7fa;color:#11151d;box-shadow:0 30px 60px rgba(0,0,0,.5)">
  <div style="background:var(--a);padding:20px 24px;display:flex;gap:16px;align-items:center"><svg width="64" height="64" viewBox="0 0 64 64"><rect x="10" y="14" width="44" height="36" rx="10" fill="#0a0c10"/><circle cx="25" cy="32" r="5" fill="var(--a)"/><circle cx="39" cy="32" r="5" fill="var(--a)"/><rect x="29" y="4" width="6" height="10" rx="3" fill="#0a0c10"/></svg>
  <div><div style="font:700 13px Inter;letter-spacing:.04em;opacity:.75">AGENT IDENTITY</div><div style="font:700 26px/1.1 Outfit">${esc(o.name)}</div><div style="font-size:15px">${esc(o.role)}</div></div></div>
  <div style="padding:12px 24px 6px">${o.fields.map(f=>`<div style="display:grid;grid-template-columns:120px 1fr;gap:12px;padding:9px 0;border-bottom:1px solid #dde1e8;font-size:16px"><span style="color:#5b6577">${esc(f[0])}</span><b style="font-weight:600">${esc(f[1])}</b></div>`).join('')}</div>
  <div style="padding:10px 24px 16px;display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#5b6577"><span>${esc(o.footer||'')}</span><svg width="110" height="26">${Array.from({length:30},(_,i)=>`<rect x="${i*3.6}" y="0" width="${[1,2,1,3][i%4]}" height="26" fill="#11151d"/>`).join('')}</svg></div></div>`;
V.hier=(o,w,h)=>{const a=col(o.p),n=o.kids.length;return `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%">
  <div style="border-radius:16px;padding:16px 26px;text-align:center;background:color-mix(in srgb,${a} 20%,var(--panel));border:2px solid ${a}"><div style="font:700 24px Outfit">${esc(o.root.t)}</div><div class="lbl" style="color:#dfe3ea">${esc(o.root.s)}</div></div>
  <div style="width:2px;height:34px;background:${a}"></div><div style="height:2px;width:${100-100/n}%;background:${a}"></div>
  <div class="row" style="width:100%">${o.kids.map(k=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="width:2px;height:28px;background:${a}"></div><div style="width:100%;border-radius:14px;background:var(--panel);border:1px solid var(--line);padding:14px">
  <div style="font:700 19px Outfit;margin-bottom:8px">${esc(k.t)}</div>${k.i.map(x=>`<div class="chip" style="margin-top:6px;display:flex;gap:8px;align-items:center;font-size:15px"><i style="width:10px;height:10px;border-radius:50%;background:${a}"></i>${esc(x)}</div>`).join('')}</div></div>`).join('')}</div></div>`};
V.board=(o,w,h)=>{const S={GA:'var(--P4)',Preview:'var(--P3)',Limited:'#ff9d3c',New:'var(--P1)'},rh=(h-10)/o.rows.length;
  return o.rows.map(r=>`<div style="display:grid;grid-template-columns:1fr 96px 64px;align-items:center;gap:12px;height:${rh}px;border-bottom:1px solid var(--line);font-size:17px"><span>${esc(r.t)}</span><span style="justify-self:start;font:700 13px Inter;padding:4px 10px;border-radius:999px;color:#0a0c10;background:${S[r.st]||'var(--dim)'}">${esc(r.st)}</span><span class="lbl" style="white-space:nowrap;text-align:right">${esc(r.d)}</span></div>`).join('')};
V.columns=(o,w,h)=>`<div class="row" style="height:100%">${o.cols.map(c=>`<div style="flex:1;border-radius:16px;background:var(--panel);border:1px solid var(--line);padding:22px 24px;display:flex;flex-direction:column">
  <div style="font:700 24px Outfit;color:var(--a)">${esc(c.t)}</div><div class="big" style="font-size:84px;margin-top:10px">${esc(c.big)}</div><div style="font-size:16px;color:#cfd5e1;min-height:44px">${esc(c.bigl)}</div>
  <div style="margin-top:auto">${c.i.map(x=>`<div style="border-top:1px solid var(--line);padding:8px 0;font-size:17px">${esc(x)}</div>`).join('')}</div></div>`).join('')}</div>`;
V.router=(o,w,h)=>{const n=o.out.length,ox=w*0.5,rh=h/n,a=col(o.p);let s=`<svg class="fill" width="${w}" height="${h}">`;
  o.out.forEach((it,k)=>{const y=rh*k+rh/2;s+=`<path d="M${w*0.33} ${h/2}C${w*0.42} ${h/2},${w*0.4} ${y},${ox} ${y}" fill="none" stroke="${a}" stroke-opacity="${it.hi?1:.4}" stroke-width="${it.hi?4:2}"/>`});
  s+=`<path d="M150 ${h/2}H${w*0.2}" stroke="${a}" stroke-width="4"/></svg>
  <div class="chip" style="position:absolute;left:0;top:${h/2-26}px;width:150px;text-align:center;font:600 18px Inter;padding:14px">${esc(o.in)}</div>
  <div style="position:absolute;left:${w*0.2}px;top:${h/2-70}px;width:${w*0.13}px;height:140px;border-radius:24px;background:${a};color:#0a0c10;display:grid;place-items:center;text-align:center;font:800 22px/1.1 Outfit;padding:10px">${esc(o.mid)}</div>`;
  o.out.forEach((it,k)=>{const y=rh*k+rh/2;s+=`<div style="position:absolute;left:${ox+10}px;right:0;top:${y-rh/2+6}px;height:${rh-12}px;border-radius:12px;padding:10px 16px;display:flex;flex-direction:column;justify-content:center;background:${it.hi?`color-mix(in srgb,${a} 18%,var(--panel))`:'var(--panel)'};border:${it.hi?2:1}px solid ${it.hi?a:'var(--line)'}"><div style="font:700 20px Outfit">${esc(it.t)}</div><div style="font-size:14px;color:#cfd5e1">${esc(it.s)}</div></div>`});
  return s};
V.compare=(o,w,h)=>{const rh=(h-90)/o.items.length,a=col(o.p);
  return `<div class="row" style="gap:22px;margin-bottom:18px;font-size:15px"><span><i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#6f7889;margin-right:6px"></i>${esc(o.a)}</span><span><i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${a};margin-right:6px"></i>${esc(o.b)}</span></div>`+
  o.items.map(it=>{const X=v=>8+v/it.max*(w-120);const xa=X(it.a),xb=X(it.b),l=Math.min(xa,xb),r=Math.max(xa,xb);
    return `<div style="position:relative;height:${rh}px"><div style="font:600 18px Inter">${esc(it.l)}</div><div style="position:absolute;left:0;right:0;top:${rh/2+6}px;height:2px;background:var(--line)"></div>
    <div style="position:absolute;left:${l}px;width:${r-l}px;top:${rh/2+1}px;height:12px;border-radius:6px;background:color-mix(in srgb,${a} 35%,transparent)"></div>
    <div style="position:absolute;left:${xa-11}px;top:${rh/2-4}px;width:22px;height:22px;border-radius:50%;background:#6f7889"></div><div style="position:absolute;left:${xa-40}px;width:80px;text-align:center;top:${rh/2+22}px;font-size:15px;color:var(--dim)">${esc(it.fa)}</div>
    <div style="position:absolute;left:${xb-13}px;top:${rh/2-6}px;width:26px;height:26px;border-radius:50%;background:${a}"></div><div style="position:absolute;left:${xb-50}px;width:100px;text-align:center;top:${rh/2-44}px;font:700 26px Outfit;color:${a}">${esc(it.fb)}</div></div>`}).join('')+
  `<div class="lbl" style="margin-top:8px">${esc(o.foot||'')}</div>`};
V.stack=(o,w,h)=>{const g=8,lh=(h-g*(o.layers.length-1))/o.layers.length;
  return o.layers.map((l,i)=>`<div style="display:flex;align-items:center;gap:18px;height:${lh}px;margin-top:${i?g:0}px;border-radius:12px;background:linear-gradient(90deg,color-mix(in srgb,${col(l.p)} 24%,var(--panel)),var(--panel) 60%);border-left:6px solid ${col(l.p)};padding:0 20px">
  <div style="flex:0 0 ${w>800?170:110}px;font:700 ${lh>70?26:21}px Outfit">${esc(l.t)}</div><div style="font-size:${lh>70?18:16}px;color:#d6dbe5;line-height:1.3">${esc(l.s)}</div><div class="lbl" style="margin-left:auto;font:700 13px Inter;color:${col(l.p)}">${l.p==='stack'?'':esc(l.p)}</div></div>`).join('')};
V.triangle=(o,w,h)=>{const P=[[w/2,112],[w*0.24,h-24],[w*0.76,h-24]],cs=['var(--P4)','var(--P2)','var(--P3)'];
  let s=`<svg class="fill" width="${w}" height="${h}"><polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="rgba(47,209,123,.07)" stroke="var(--P4)" stroke-opacity=".6" stroke-width="3"/>${P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="${cs[i]}"/>`).join('')}</svg>
  <div style="position:absolute;left:${w*0.36}px;right:${w*0.36}px;top:${h*0.6}px;text-align:center;font:600 18px/1.3 Outfit;color:var(--dim)">${esc(o.core)}</div>`;
  const place=[`left:${w/2-300}px;top:0;width:600px;text-align:center`,`left:0;top:${h*0.38}px;width:${w*0.3}px`,`right:0;top:${h*0.38}px;width:${w*0.3}px;text-align:right`];
  o.items.forEach((it,i)=>{s+=`<div style="position:absolute;${place[i]}"><div style="font:700 30px Outfit;color:${cs[i]}">${esc(it.t)}</div>${i===0?`<div style="font-size:17px;color:#d6dbe5;margin-top:4px">${it.i.map(esc).join(' · ')}</div>`:it.i.map(x=>`<div style="font-size:17px;color:#d6dbe5;margin-top:4px">${esc(x)}</div>`).join('')}</div>`});
  return s};
V.bars=(o,w,h)=>{const rh=(h-40)/o.items.length;return `<div class="lbl" style="margin-bottom:10px">${esc(o.cap||'')}</div>`+o.items.map(it=>`<div style="height:${rh}px;display:flex;flex-direction:column;justify-content:center">
  <div style="font-size:17px;margin-bottom:8px">${esc(it.l)}</div><div style="display:flex;align-items:center;gap:14px"><div style="flex:1;height:34px;background:var(--panel);border-radius:8px;overflow:hidden"><div style="width:${it.val/o.max*100}%;height:100%;background:linear-gradient(90deg,color-mix(in srgb,var(--a) 50%,transparent),var(--a));border-radius:8px"></div></div><div class="acc" style="flex:0 0 96px;font:700 30px Outfit;white-space:nowrap">${esc(it.f)}</div></div></div>`).join('')};
V.rings=(o,w,h)=>{const n=o.items.length,R=Math.min(h/2-6,w*0.33),core=R/(n+1.2),step=(R-core)/n,cx=R+4,cy=h/2,a=col(o.p);let s=`<svg class="fill" width="${w}" height="${h}">`;
  o.items.forEach((it,k)=>{const r=R-k*step;s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="color-mix(in srgb, ${a} ${10+k*12}%, var(--stage))" stroke="var(--stage)" stroke-width="3"/><text x="${cx}" y="${cy-r+step*0.62}" text-anchor="middle" fill="#ffffff" fill-opacity=".8" font-family="Inter" font-weight="700" font-size="14">${k+1}</text>`});
  s+=`<circle cx="${cx}" cy="${cy}" r="${core}" fill="${a}"/><text x="${cx}" y="${cy+6}" text-anchor="middle" fill="#0a0c10" font-family="Outfit" font-weight="800" font-size="18">${esc(o.core)}</text></svg>`;
  return s+`<div style="position:absolute;left:${2*R+30}px;right:0;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:14px">${o.items.map((it,k)=>`<div style="display:flex;gap:12px;align-items:baseline"><b style="font:800 18px Outfit;color:${a}">${k+1}</b><div><div style="font:700 21px Outfit">${esc(it.t)}</div><div class="lbl" style="font-size:15px">${esc(it.s)}</div></div></div>`).join('')}</div>`};
const G={cloud:'<path d="M14 38h30a9 9 0 0 0 0-18 13 13 0 0 0-25-3 10 10 0 0 0-5 21z"/>',shield:'<path d="M30 6l20 8v14c0 12-9 21-20 26-11-5-20-14-20-26V14z"/><path d="M21 30l7 7 12-14"/>',spark:'<path d="M30 6c2 13 11 22 24 24-13 2-22 11-24 24-2-13-11-22-24-24 13-2 22-11 24-24z"/>',db:'<ellipse cx="30" cy="14" rx="18" ry="7"/><path d="M12 14v32c0 4 8 7 18 7s18-3 18-7V14M12 30c0 4 8 7 18 7s18-3 18-7"/>',chip:'<rect x="16" y="16" width="28" height="28" rx="4"/><rect x="24" y="24" width="12" height="12"/><path d="M22 8v8M30 8v8M38 8v8M22 44v8M30 44v8M38 44v8M8 22h8M8 30h8M8 38h8M44 22h8M44 30h8M44 38h8"/>',cart:'<path d="M6 10h8l6 28h26l6-20H18"/><circle cx="24" cy="48" r="4"/><circle cx="42" cy="48" r="4"/>',code:'<path d="M20 16L8 30l12 14M40 16l12 14-12 14M34 10l-8 40"/>',robot:'<rect x="14" y="20" width="32" height="24" rx="6"/><circle cx="24" cy="32" r="3"/><circle cx="36" cy="32" r="3"/><path d="M30 20v-8M26 12h8M14 32H8M46 32h6M22 44v8M38 44v8"/>'};
V.grid8=(o,w,h)=>`<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:1fr 1fr;gap:14px;height:100%">${o.items.map(it=>`<div style="border-radius:16px;background:linear-gradient(160deg,color-mix(in srgb,${col(it.p)} 20%,var(--panel)),var(--panel) 70%);border:1px solid var(--line);padding:16px 18px;display:flex;flex-direction:column">
  <div style="display:flex;justify-content:space-between;align-items:start"><svg width="52" height="52" viewBox="0 0 60 60" fill="none" stroke="${col(it.p)}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${G[it.g]||''}</svg><span class="lbl" style="font:700 14px Inter">${esc(it.id)}</span></div>
  <div style="font:700 23px/1.1 Outfit;margin-top:auto">${esc(it.t)}</div><div style="font-size:15px;color:#cfd5e1;margin-top:4px">${esc(it.s)}${dag(it)}</div></div>`).join('')}</div>`;
V.roadmap=(o,w,h)=>`<div class="row" style="gap:6px;height:100%">${o.items.map((it,i)=>`<div style="flex:1;position:relative;padding:26px 56px 22px ${i?52:28}px;background:color-mix(in srgb,var(--a) ${18+i*14}%,var(--panel));clip-path:polygon(0 0,calc(100% - 34px) 0,100% 50%,calc(100% - 34px) 100%,0 100%${i?',34px 50%':''})">
  <div style="font:700 16px Inter;color:var(--dim)">${esc(it.t)}</div><div style="font:700 30px/1.1 Outfit;margin:6px 0 14px">${esc(it.h)}</div>${it.i.map(x=>`<div style="font-size:16px;padding:6px 0;border-top:1px solid rgba(255,255,255,.12)">${esc(x)}</div>`).join('')}</div>`).join('')}</div>`;

/* ---------- slide parsing & assembly ---------- */
function parse(src){return src.split('\n---\n').slice(1).filter(b=>b.trim()).map(b=>{
  const m=b.match(/<!-- id: ([\w-]+) \| layout: (\w+) \| pillar: ([\w-]+)(?: \| proof: ([\w,-]+))? -->/)||[,'x','full','none',''];
  let viz=null;b=b.replace(/```viz\n([\s\S]*?)\n```/,(_,j)=>{try{viz=JSON.parse(j)}catch(e){viz={type:'error',e:e.message}}return ''});
  const lines=b.split('\n').filter(l=>!l.startsWith('<!--'));
  const notes=lines.filter(l=>l.startsWith('Note:')).map(l=>l.slice(5).trim()).join(' ');
  const rest=lines.filter(l=>!l.startsWith('Note:'));
  const kick=(rest.find(l=>l.startsWith('### '))||'').slice(4),title=(rest.find(l=>l.startsWith('# '))||'').slice(2);
  const body=rest.filter(l=>!/^#{1,3} /.test(l)).join('\n').trim();
  return {id:m[1],layout:m[2],pillar:m[3],proof:(m[4]||'').split(',').filter(Boolean),kick,title,body,viz,notes}})}
const BOX={full:[1136,422],split:[636,608]};
function slideHTML(s,label){
  const a=col(s.pillar==='none'?'P1':s.pillar);
  const [w,h]=BOX[s.layout]||BOX.full;
  let viz='';if(s.viz){const f=V[s.viz.type];viz=`<div class="viz">${f?f(s.viz,w,h):'<div class="chip">Unknown viz: '+esc(s.viz.type)+'</div>'}</div>`}
  const hasV=s.viz&&JSON.stringify(s.viz).includes('"v":1');
  return `<div class="cv lay-${s.layout}" style="--a:${a}"><div class="txt">${s.kick?`<div class="kick">${inl(s.kick)}</div>`:''}<h1>${inl(s.title)}</h1>${s.body?`<div class="body">${mdLite(s.body)}</div>`:''}</div>${viz}
  ${s.layout==='title'?'<div class="bars4"><i style="background:var(--P1)"></i><i style="background:var(--P2)"></i><i style="background:var(--P3)"></i><i style="background:var(--P4)"></i></div>':''}
  <div class="foot"><span class="v">${hasV?'† Verify against primary source before external use':''}</span><span>${esc(label||'')}</span></div>
  ${s.proof.length?`<div class="deeper"><span>Go deeper</span>${s.proof.map(p=>`<button class="pf" data-proof="${esc(p)}" data-slide="${esc(s.id)}">${esc(p)}</button>`).join('')}</div>`:''}</div>`}

