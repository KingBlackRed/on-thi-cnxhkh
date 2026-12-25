function findBar(){return `<label class="search">${ic('search')}<input type="search" id="find" placeholder="Tìm bài, chẳng hạn “gia đình”…" aria-label="Tìm bài trong cả 7 chương" autocomplete="off"></label>`;}
function lessonRow(l,focusQuiz=false){const done=mem.done.includes(l.id),stat=mem.stats[l.id],saved=mem.saved.includes(l.id);return `<div class="lessonrow">
 <span class="rowid ${done?'finished':''}" ${done?'aria-label="Đã học"':''}>${done?ic('ok'):l.id}</span>
 <div class="rowtitle"><a href="${pathOf(l,focusQuiz?'luyen':'bai')}">${esc(l.title)}${saved?' '+ic('save',15):''}</a><small>${focusQuiz?'Chương '+l.n+' · ':''}${l.qids.length} câu${stat?' · Tốt nhất '+stat.best+'/'+l.qids.length:''}${done?' · Đã học':''}</small></div>
 <div class="rowlinks">${link(pathOf(l),'Học','book','textbtn secondary')}${link(pathOf(l,'luyen'),'Luyện','quiz','btn soft compact')}</div></div>`;}
function chapterSide(){return `<aside class="chapterlist"><label class="pickchap">Chọn chương<select id="pickChapter">${CH.map(c=>'<option value="'+c.n+'" '+(chosen===c.n?'selected':'')+'>'+c.n+'. '+esc(c.short)+'</option>').join('')}</select></label><p class="mini">Danh sách chương</p><div class="chapterbuttons" role="group" aria-label="Chọn chương">${CH.map(c=>`<button class="chapchoice" type="button" data-act="choose" data-n="${c.n}" aria-pressed="${chosen===c.n}">${ctag(c)}<span>${esc(c.short)}</span><small>${doneCount(c)}/${c.lessons.length}</small></button>`).join('')}</div><div class="overall"><span>Tiến độ đọc <b>${mem.done.length}/${LES.length}</b></span>${progress(mem.done.length,LES.length)}<small>${solvedCount()} bài đã trả lời đúng hết</small></div></aside>`;}
function filterTopics(q){const val=norm(q);const results=$('#results');results.hidden=!val;$('#catalog').hidden=!!val;if(!val){results.innerHTML='';return;}
 const all=LES.filter(l=>{if(!l.terms)l.terms=norm([l.id,l.title,l.goal,l.lead,l.recap,ch(l.n).title,JSON.stringify(l.body)].join(' '));return val.split(/\s+/).every(k=>l.terms.includes(k));});
 all.sort((a,b)=>Number(norm(b.title).includes(val))-Number(norm(a.title).includes(val)));
 results.innerHTML=`<div class="panel"><div class="between"><b aria-live="polite">${all.length} mục phù hợp</b>${btn('clearFind','Xóa tìm kiếm','x','textbtn')}</div>${all.length?all.map(l=>lessonRow(l,location.hash.startsWith('#luyen'))).join(''):'<p>Thử viết không dấu hoặc tìm một từ ngắn hơn.</p>'}</div>`;
}
function heroArt(){return `<svg class="heroArt" aria-hidden="true" viewBox="0 0 480 260" fill="none" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd58d"/><stop offset="1" stop-color="#ffab6b"/></linearGradient><linearGradient id="page"><stop stop-color="#b6e5df"/><stop offset=".55" stop-color="#f5fbec"/><stop offset="1" stop-color="#d9f3e9"/></linearGradient></defs>
 <g stroke="#78ccb9" stroke-width="1.2" opacity=".33"><circle cx="260" cy="134" r="110" stroke-dasharray="4 6"/><path d="M41 159Q230 8 419 73T173 230Q53 233 41 159Z"/><path d="M74 109C41 33 294 44 435 181Q487 241 326 212"/></g>
 <g fill="#91e1ce"><circle cx="98" cy="86" r="3.7"/><circle cx="394" cy="154" r="3.5"/><circle cx="193" cy="34" r="3"/></g>
 <g stroke="#f8d28b" stroke-width="2" stroke-linecap="round"><path d="M362 34v13m-6.5-6.5h13M67 137v10m-5-5h10M416 102v11m-5.5-5.5h11"/></g>
 <circle cx="261" cy="111" r="68" fill="url(#sky)"/><path fill="#fff1bd" d="m261 55 5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1Z"/>
 <path d="M114 155v-38h17V83h15v37h9V96h21v53h12v-29h8v-10h11v10h12V97l8-13 8 13v44h12v-25h10v36h19v-35h23V93h10V78h10v15h13v35h7v-23h24v39l18-9v24Z" fill="#348789"/>
 <g fill="#85dbca"><path d="M162 104h7v7h-7zm0 12h7v7h-7zm0 12h7v7h-7zm147-24h6v6h-6zm10 0h6v6h-6zm-10 12h6v6h-6zm10 0h6v6h-6zm28-2h9v5h-9zm0 10h9v5h-9z"/></g>
 <path d="M155 158v-23l25-12v12l25-12v12l24-12v39zm110-12v-31h9V94h8v21h10v-11h7v24h34v21z" fill="#16526a"/>
 <path d="M97 168q76-25 145 14 52-35 148-16l-12 39q-87-15-136 23-68-36-132-21z" fill="#65cbba" stroke="#0c3946" stroke-width="3" stroke-linejoin="round"/>
 <path d="M111 159q69-19 131 17 68-38 136-18l-6 42q-75-13-130 21-68-31-125-19z" fill="#89c7c4"/>
 <path d="M240 214q-52-35-122-19l-3-46q68-13 125 28z" fill="#dcf4ed"/><path d="M242 214q44-33 125-21l4-46q-79-10-129 30z" fill="url(#page)"/>
 <g stroke="#75b4b1" stroke-width="2.5" stroke-linecap="round"><path d="M132 161q47-7 90 19m-89-9q47-7 89 18m-88-8q45-7 67 7M259 180q39-23 94-20m-94 29q39-23 93-19m-93 28q31-17 57-17"/></g>
 <path d="M297 155q8-3 18-5l-4 55-9-7-9 12z" fill="#f38966"/>
 <path d="M80 188q-3-31-23-40-2 21 23 40m4 4q-27-20-46-8 16 15 46 8m2 1q20-35 6-55-17 13-6 55m321-11q4-36 27-39-1 22-27 39m-5 6q26-21 46-9-13 12-46 9m-4-2q-13-31-2-46 13 13 2 46" fill="#50ad9e"/>
 </svg>`;}
function listSection(quiz=false){const c=ch(chosen),drills=allIds(c).length;
 return `<section class="chapterview"><div class="chapterintro"><div class="kicker">Chương ${pad(c.n)} ${badge(c)}</div><h2>${esc(c.title)}</h2><div class="subline">${c.lessons.length} mục · ${drills} câu luyện · ${c.rids.length} câu tổng kết</div>
 <div class="actions">${link('#bai/'+c.n,'Đọc cả chương','book','btn '+(quiz?'':'primary'))}${link('#luyen/'+c.n,'Luyện cả chương','quiz','btn '+(quiz?'primary':''))}${reviewLink(c)}${link('#phieu/'+c.n,'Phiếu in','print','textbtn secondary')}</div></div>
 ${c.lessons.map(l=>lessonRow(l,quiz)).join('')}
 <div class="endchapter"><div><h3>Ôn cuối chương ${c.n}</h3><small>${esc(statusOf('r'+c.n))} · ${c.rids.length} câu tổng kết</small></div><div class="actions">${link('#on-nhanh/'+c.n,'Ôn nhanh','layers','btn')}${reviewLink(c,'btn primary')}</div></div></section>`;
}
function indexPage(quiz=false){const l=lookup.get(mem.last)||LES[0];title(quiz?'Ngân hàng câu hỏi':'Tổng quan');frame(quiz?'luyen':'tong-quan');
 main.innerHTML=`<div class="shell overview">${quiz?`<div class="intro"><div class="kicker">Tự luyện · SP1035</div><h1>Ngân hàng trắc nghiệm</h1><p>${trainingCount()} câu theo bài, ${CH.reduce((sum,c)=>sum+c.rids.length,0)} câu tổng kết${SETS.length?' và '+SETS.reduce((s,x)=>s+x.ids.length,0)+' câu theo bộ đề':''}. Sau khi nộp bài, bạn có thể xem lời giải và luyện lại câu sai.</p><div class="actions">${link('#cac-bo','Tổng kết và bộ đề','target','btn primary')}${link(mem.miss.length?'#luyen/sai':'#so-tay','Ôn câu sai ('+mem.miss.length+')','reset','btn soft')}${link('#thi','Thi thử','timer','btn')}${link('#phieu/'+chosen,'Phiếu in','print','btn')}</div></div>`:`<section class="hero"><div class="herocopy"><div class="kicker">Góc ôn thi · SP1035</div><h1>Chủ nghĩa xã hội khoa học</h1><p>7 chương <i></i> ${LES.length} bài học <i></i> ${BANK.size} câu trắc nghiệm</p><div class="actions">${link(pathOf(l),mem.last?'Học tiếp mục '+l.id:'Bắt đầu học','book','btn bright','right')}${link('#thi','Thi thử 50 phút','timer','btn outline')}</div></div>${heroArt()}</section>
 <nav class="quick" aria-label="Công cụ ôn thi">${link('#cac-bo','Tổng kết 7 chương','target','textbtn')}${link('#on-nhanh/'+chosen,'Ôn nhanh','layers','textbtn')}${link('#bo-de','Luyện theo đề','quiz','textbtn')}${link('#huong-dan','Tài liệu và hướng dẫn','book','textbtn secondary')}</nav>`}
 <div class="sectionbar"><h2>${quiz?'Chọn phần luyện':'Mục lục bài học'}</h2>${findBar()}</div><div id="catalog" class="catalog">${chapterSide()}${listSection(quiz)}</div><div id="results" hidden></div></div>`;
 const current=$('.chapchoice[aria-pressed="true"]');if(current&&current.offsetLeft>$('.chapterbuttons').clientWidth/2)$('.chapterbuttons').scrollLeft=current.offsetLeft-35;
}
function reviewRows(){return CH.map(c=>`<div class="lineitem modeitem"><div><strong>${c.n}. ${esc(c.short)}</strong><small>${statusOf('r'+c.n)}</small></div><div class="actions">${link('#on-nhanh/'+c.n,'Ôn nhanh','layers','textbtn')}${link('#phieu/'+c.n+'/tong-ket','In','print','textbtn secondary')}${reviewLink(c,'btn soft compact')}</div></div>`).join('');}
function setRows(){return SETS.map(s=>`<div class="lineitem modeitem"><div><strong>${esc(s.title)}</strong><small>${s.ids.length} câu · ${statusOf(s.key)}</small></div><div class="actions">${COURSE.local?sourceLink(s.source,s.start||0,'Tài liệu gốc'):''}${s.ids.length===40?link('#thi/'+s.key,'Thi 50 phút','timer','textbtn'):''}${link('#phieu/bo/'+s.key,'In','print','textbtn secondary')}${link('#bo/'+s.key,mem.attempts[s.key]?.ended?'Xem kết quả':mem.attempts[s.key]?'Tiếp tục':'Làm bài','quiz','btn soft compact')}</div></div>`).join('');}
function setsPage(extras=false){frame('luyen');title(extras?'Luyện theo đề':'Tổng kết 7 chương');
 const summary=`<section class="panel"><h2>Trắc nghiệm tổng kết</h2><p class="subline">Mỗi chương có 20 câu mới, khác với phần luyện theo bài. Bạn có thể làm theo tốc độ của mình.</p>${reviewRows()}</section>`;
 const more=`<section class="panel"><h2>Luyện theo đề</h2><p class="subline">Các bộ đề bám theo chủ đề của những bài kiểm tra và đề thi trước đây. Mỗi câu đều có lời giải. ${link('#huong-dan','Xem tài liệu tham khảo','', 'intext')}</p>${setRows()}</section>`;
 main.innerHTML=`<section class="shell slim">${crumb([['Trắc nghiệm','#luyen'],['Bộ câu hỏi']])}<div class="intro shallow"><div class="kicker">Ôn tập SP1035</div><h1>${extras?'Luyện theo đề':'Tổng kết 7 chương'}</h1><p>Nếu chưa làm xong, bạn có thể quay lại bằng trình duyệt này. Sau khi nộp, bạn sẽ thấy lời giải và có thể làm lại cả bài hoặc chỉ ôn những câu chưa đúng.</p></div>${extras?more+summary:summary+more}</section>`;
}
function recall(c){chosen=c.n;frame('bai');title('Ôn nhanh chương '+c.n);
 main.innerHTML=`<section class="shell slim recall">${crumb([['Mục lục','#tong-quan/'+c.n],['Chương '+c.n,'#bai/'+c.n],['Ôn nhanh']])}
 <div class="intro shallow"><div class="kicker">Ôn nhanh · Chương ${c.n}</div><h1>${esc(c.title)}</h1><p>Thử trả lời từng câu trước khi mở thẻ. Nếu vẫn còn phân vân, bạn có thể đọc lại ví dụ trong bài.</p></div>
 <div class="between recalltools"><label>Chương <select id="recallChapter">${CH.map(v=>`<option value="${v.n}" ${c===v?'selected':''}>${v.n}. ${esc(v.short)}</option>`).join('')}</select></label>${btn('expand','Mở tất cả','down','textbtn')}
 </div>${c.lessons.map(l=>`<details class="panel flash"><summary><span class="rowid">${l.id}</span><span>${rich(l.lead)}</span>${ic('down')}</summary><div><p>${rich(l.recap)}</p><div class="actions">${link(pathOf(l),'Đọc lại mục '+l.id,'book','textbtn')}${link(pathOf(l,'luyen'),'Luyện '+l.qids.length+' câu','quiz','textbtn')}</div></div></details>`).join('')}
 <div class="actions">${reviewLink(c,'btn primary')}${link('#bai/'+c.n,'Đọc cả chương','book','btn')}${link('#cac-bo','Các chương khác','list','btn')}</div></section>`;
 const cards=$$('.flash'),button=$('[data-act="expand"]');
 function sync(){button.innerHTML=ic('down')+(cards.every(v=>v.open)?'Thu gọn tất cả':'Mở tất cả');}
 cards.forEach(v=>v.addEventListener('toggle',sync));button.onclick=()=>{const expand=cards.some(v=>!v.open);cards.forEach(v=>v.open=expand);sync();};
 $('#recallChapter').onchange=e=>go('#on-nhanh/'+e.target.value);
}
