function bodyContent(l){let data='';
 for(let [kind,x,rows] of l.body){

 if(kind==='p')data+='<p>'+rich(x)+'</p>';
 if(kind==='heading')data+='<h3>'+rich(x)+'</h3>';
 if(kind==='table')data+=smallTable(x.map(rich),rows.map(r=>r.map(rich)));
 if(kind==='flow')data+='<div class="flow">'+x.map(t=>'<span>'+rich(t)+'</span>').join(ic('right',18))+'</div>';
 if(kind==='^')data+='<p class="cap">'+rich(x)+'</p>';
 if(kind==='=')data+='<div class="formula">'+rich(x)+'</div>';
 if(kind==='>'||kind==='!'){data+=`<div class="callout ${kind==='!'?'pitfall':'example'}"><b>${ic(kind==='!'?'light':'target',18)}${kind==='!'?'Dễ nhầm':'Ví dụ'}</b><div>${rich(x)}</div></div>`;}

 }return data+`<div class="takeaway"><b>Ghi nhớ</b> ${rich(l.recap)}</div>`;}
function controlsFor(l){const done=mem.done.includes(l.id),saved=mem.saved.includes(l.id);
 return `<div class="studyactions">${btn('done',done?'Đã học':'Đánh dấu đã học','ok',done?'btn soft selected':'btn','data-id="'+l.id+'" aria-pressed="'+done+'"')}${btn('save',saved?'Đã lưu':'Lưu bài','save','textbtn bookmark','data-id="'+l.id+'" aria-pressed="'+saved+'"')}${link(pathOf(l,'luyen'),'Luyện '+l.qids.length+' câu','quiz','btn primary','right')}</div>`;}
function article(l,full){return `<article class="paper" id="m${l.id.replace('.','-')}"><div class="articlelead"><div class="kicker">Mục ${l.id} ${badge(ch(l.n))}</div><${full?'h2':'h1'}>${esc(l.title)}</${full?'h2':'h1'}><p class="lead">${rich(l.lead)}</p></div><div class="prose">${bodyContent(l)}</div>${srcLinks(l)}${controlsFor(l)}</article>`;}

function lessonView(c,l){const full=!l,first=l||c.lessons[0],i=LES.indexOf(first),prior=LES[i-1],nxt=LES[i+(full?c.lessons.length:1)];
 chosen=c.n;mem.last=first.id;writeMem();frame('bai');title(l?l.title:c.title);
 main.innerHTML=`<div class="shell reading">${crumb([['Mục lục','#tong-quan/'+c.n],['Chương '+c.n,full?'':'#bai/'+c.n],[full?'Toàn chương':'Mục '+l.id]])}
 <div class="readgrid"><aside class="readrail"><label class="chapterselect"><span>Chuyển chương</span><select id="jumpChapter">${CH.map(k=>'<option value="'+k.n+'" '+(c===k?'selected':'')+'>'+k.n+'. '+esc(k.short)+'</option>').join('')}</select></label>
 <details class="toc" ${matchMedia('(min-width: 901px)').matches?'open':''}><summary>${ic('list')}Các bài trong chương ${c.n}${ic('down',16)}</summary><div>${c.lessons.map(k=>`<a ${k===l?'aria-current="page"':''} data-target="${k.id}" href="${full?'#bai/'+c.n+'/muc/'+k.j:pathOf(k)}"><span>${k.id}</span>${esc(k.title)}${mem.done.includes(k.id)?ic('ok',16):''}</a>`).join('')}</div></details><div class="railbottom">${link('#bai/'+c.n,'Đọc cả chương','book','textbtn')}${link('#luyen/'+c.n,'Luyện cả chương','quiz','textbtn')}${link('#on-nhanh/'+c.n,'Ôn nhanh','layers','textbtn')}${reviewLink(c,'textbtn')}</div></aside>
 <div class="readmain"><div class="studybar">${full?'<span>Chương '+c.n+'</span>':link('#tong-quan/'+c.n,esc(c.short),'layers','textbtn secondary')}${'<div class="printlinks">'+link(full?'#phieu/'+c.n:pathOf(l,'phieu'),'In câu hỏi','quiz','textbtn secondary')+btn('print',full?'In chương':'In bài','print','textbtn secondary')+'</div>'}</div>
 ${full?`<div class="chapterheading"><h1>${esc(c.title)}</h1><p>${c.lessons.length} bài · ${allIds(c).length} câu luyện tập</p><div class="actions">${link('#luyen/'+c.n,'Luyện cả chương','quiz','btn primary')}${link('#on-nhanh/'+c.n,'Ôn nhanh','layers','btn')}${reviewLink(c)}</div></div>`:''}
 ${(l?[l]:c.lessons).map(a=>article(a,full)).join('')}
 ${full||l===c.lessons.at(-1)?`<section class="endchapter finishchapter"><div><h3>Kiểm tra cuối chương ${c.n}</h3><p>20 câu tổng kết · ${statusOf('r'+c.n)}</p></div><div class="actions">${link('#on-nhanh/'+c.n,'Ôn nhanh','layers','btn')}${reviewLink(c,'btn primary')}</div></section>`:''}
 <div class="nextprev">${prior?link(full?'#bai/'+prior.n:pathOf(prior),full?'Chương '+prior.n:prior.id+' '+esc(prior.title),'left','pre'):'<span></span>'}${nxt?link(full?'#bai/'+nxt.n:pathOf(nxt),full?'Chương '+nxt.n:nxt.id+' '+esc(nxt.title),'','nex','right'):link('#thi','Làm đề thi thử','timer','nex','right')}</div></div></div></div>`;

}
