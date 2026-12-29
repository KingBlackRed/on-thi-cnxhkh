function paperUrl(m){return m.opts.review?'#phieu/'+m.opts.c+'/tong-ket':m.opts.set?'#phieu/bo/'+m.key:m.opts.quiz?'#phieu/quiz/'+m.opts.quiz:m.path.replace('#luyen','#phieu');}
// Print and answer sheets must agree even if opened in different browser sessions.
function paperRows(m){let seed=47;
 for(const c of m.key)seed=(seed*31+c.charCodeAt(0))>>>0;
 const mix=values=>{const out=values.slice();for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=Math.floor((seed/4294967296)*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
 let pool=[];while(pool.length<m.ids.length)pool.push(...mix([0,1,2,3]));pool=mix(pool.slice(0,m.ids.length));
 return m.ids.map((id,i)=>{const key=pool[i],order=mix([1,2,3]);order.splice(key,0,0);return {q:BANK.get(id),key,order};});}
function paperPage(key){const m=modes.get(key);if(!m)return go('#luyen');frame('luyen');const label=m.name;title('Phiếu luyện · '+label);
 const rows=paperRows(m);
 const heading=`<div class="kicker">CNXHKH · ${rows.length} câu · Mỗi câu chọn một đáp án</div><h1>${esc(label)}</h1>`;
 main.innerHTML=`<div class="shell slim sheet"><div class="screenonly">${crumb([['Trắc nghiệm','#luyen'],['Phiếu in']])}<div class="panel toolbar"><h2>Tự luyện trên giấy</h2><p>In phần câu hỏi để tự làm. Bản lời giải có cùng thứ tự câu và đáp án, bạn có thể mở sau khi làm xong.</p><label class="choosepaper">Nội dung <select id="sheetpick">${[...modes.values()].map(t=>`<option value="${paperUrl(t)}" ${t.key===key?'selected':''}>${esc(t.name)} · ${t.ids.length} câu</option>`).join('')}</select></label><div class="actions">${btn('printQuiz','In câu hỏi','print','btn primary')}${btn('keys','Hiện lời giải','light','btn')}${btn('printKey','In lời giải','print','btn')}${link(m.path,'Làm trên máy','quiz','textbtn')}</div></div></div>
 <div class="panel questionsheet">${heading}<div class="blanks">Họ tên ............................................................. &nbsp; Ngày ....................</div>
 ${rows.map(({q,order},i)=>`<section class="printitem"><h3>${i+1}. ${rich(q.stem)}</h3><ol type="A">${order.map(o=>'<li>'+rich(q.options[o])+'</li>').join('')}</ol></section>`).join('')}</div>
 <div class="panel keysheet" hidden><div class="kicker">Lời giải · CNXHKH</div><h1>${esc(label)}</h1>${rows.map(({q,key},i)=>`<section class="printitem"><h3>${i+1}. ${LETTER[key]} · ${rich(q.options[0])}</h3><p>${rich(q.explain)}</p>${link(pathOf(q.lesson),'Mục '+q.lesson.id+' · '+esc(q.lesson.title),'book','textbtn')}</section>`).join('')}</div></div>`;
 $('#sheetpick').onchange=e=>go(e.target.value);const qsEl=$('.questionsheet'),keysEl=$('.keysheet');
 const toggleKey=$('[data-act="keys"]');toggleKey.onclick=()=>{qsEl.hidden=!qsEl.hidden;keysEl.hidden=!keysEl.hidden;toggleKey.innerHTML=ic('light')+(keysEl.hidden?'Hiện lời giải':'Hiện câu hỏi');};
 const printPart=key=>{const was=qsEl.hidden;qsEl.hidden=key;keysEl.hidden=!key;
 const restore=()=>{qsEl.hidden=was;keysEl.hidden=!was;};window.addEventListener('afterprint',restore,{once:true});window.print();};
 $('[data-act="printQuiz"]').onclick=()=>printPart(false);$('[data-act="printKey"]').onclick=()=>printPart(true);
}
