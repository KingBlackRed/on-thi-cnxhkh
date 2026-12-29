function examIntro(key){frame('thi');title('Thi thử');const existing=mem.attempts.thi,ongoing=existing&&!existing.ended;
 main.innerHTML=`<section class="shell slim testintro"><div class="intro"><div class="kicker">Tự kiểm tra · SP1035</div><h1>Thi thử có tính giờ</h1><p>Chọn một đáp án đúng nhất cho mỗi câu. Bạn có thể đánh dấu câu khó để quay lại trước khi nộp bài.</p></div>
 <div class="panel">${ongoing?`<h2>Đề đang làm</h2><p>Đã trả lời ${answered(existing)}/${existing.items.length} câu. Còn <strong id="clock" role="timer">${displayTime(existing.limit-Date.now())}</strong>. Đồng hồ vẫn chạy khi bạn rời trang.</p><div class="actions">${link('#lam/thi','Tiếp tục làm bài','timer','btn primary','right')}</div>`:`<label class="typeexam">Nguồn câu hỏi<select id="examType"><option value="random">Trộn câu ngẫu nhiên theo chương</option>${SETS.filter(s=>s.ids.length===40).map(s=>`<option value="${s.key}" ${s.key===key?'selected':''}>${esc(s.title)}</option>`).join('')}</select></label><div class="settinggrid"><label>Số câu<select id="examSize">${[10,20,30,40,50,60,80,100].map(n=>`<option value="${n}" ${n===50?'selected':''}>${n} câu</option>`).join('')}</select></label><label>Thời gian<select id="examTime">${[10,15,20,30,45,50,60,90,120].map(n=>`<option value="${n}" ${n===50?'selected':''}>${n} phút</option>`).join('')}</select></label></div>
 <fieldset id="examChapters"><legend>Phạm vi thi thử</legend><div class="chapchecks">${CH.map(k=>`<label><input type="checkbox" value="${k.n}" checked><span>${k.n}. ${esc(k.short)}</span></label>`).join('')}</div></fieldset>
 <div class="between checktools">${btn('allChapters','Bỏ chọn tất cả','list','textbtn')}<span id="available" role="status" class="fine"></span></div>
 <p id="examNote" class="subline">PowerPoint chương 1, slide 6 ghi thi cuối kỳ <strong>50 câu trong 50 phút, không sử dụng tài liệu</strong>. Đề ngẫu nhiên ở đây mặc định cùng số câu và thời gian. Bạn vẫn có thể đổi thiết lập để tự luyện. Tỷ lệ câu giữa các chương chỉ là cách chia để ôn tập.</p>
 <div class="actions">${btn('startExam','Bắt đầu tính giờ','timer','btn primary')}${existing?link('#lam/thi','Xem lần thi gần nhất','quiz','btn'):''}${link('#bo-de','Luyện theo đề','book','textbtn')}</div>`}
 <p class="fine">Bài sẽ tự nộp khi hết giờ. Nếu đóng trang, đồng hồ vẫn chạy. Hãy mở lại bằng chính trình duyệt này để làm tiếp hoặc xem điểm. Bạn có thể xem lại đề gần nhất và lịch sử điểm trong Sổ tay.</p></div>
 <div class="panel"><h2>Lịch sử thi thử</h2>${historyView(true)}</div></section>`;
 if(ongoing){timer=setInterval(tick,500);return;}
 const toggleAll=$('[data-act="allChapters"]');toggleAll.onclick=()=>{const checked=examSelection().length!==CH.length;$$('#examChapters input').forEach(el=>el.checked=checked);settingsChanged();};
 $('#examType').onchange=settingsChanged;$('#examChapters').onchange=settingsChanged;$('#examSize').onchange=settingsChanged;settingsChanged();
}
function examSelection(){return $$('#examChapters input:checked').map(v=>ch(v.value));}
function fixedSet(){return SETS.find(s=>s.key===$('#examType').value&&s.ids.length===40);}
function settingsChanged(){const fixed=fixedSet();
 $('#examChapters').hidden=$('.checktools').hidden=!!fixed;
 const size=$('#examSize');
 if(fixed){if(!size.disabled)size.dataset.random=size.value;size.value='40';}
 else if(size.disabled)size.value=size.dataset.random||'50';
 size.disabled=!!fixed;
 $('#examNote').innerHTML=fixed?'Đề 40 câu biên soạn theo chủ đề '+fixed.key.toUpperCase()+'. Mỗi lần làm lại, thứ tự câu hỏi và các lựa chọn sẽ thay đổi. Bạn có thể đổi thời gian tự luyện.':'PowerPoint chương 1, slide 6 ghi thi cuối kỳ <strong>50 câu trong 50 phút, không sử dụng tài liệu</strong>. Đề ngẫu nhiên ở đây mặc định cùng số câu và thời gian. Bạn vẫn có thể đổi thiết lập để tự luyện. Tỷ lệ câu giữa các chương chỉ là cách chia để ôn tập.';
 if(fixed){$('[data-act="startExam"]').disabled=false;return;}
 const list=examSelection(),amount=Number($('#examSize').value),total=list.reduce((s,c)=>s+allIds(c).length+c.rids.length,0);
 $('[data-act="allChapters"]').innerHTML=ic('list')+(list.length===CH.length?'Bỏ chọn tất cả':'Chọn cả 7 chương');
 const info=$('#available');info.textContent=!total?'Hãy chọn ít nhất một chương.':amount>total?'Chỉ có '+total+' câu. Chọn thêm chương hoặc giảm số câu.':list.length+' chương · Có '+total+' câu để chọn ngẫu nhiên';
 info.classList.toggle('insufficient',total<amount);$('[data-act="startExam"]').disabled=total<amount;
}
function roundRobin(buckets,n){let ids=[];
 while(ids.length<n&&buckets.length){for(const b of shuffle(buckets)){if(ids.length>=n)break;if(b.length)ids.push(b.pop());}buckets=buckets.filter(b=>b.length);}
 return ids;
}
function generateExam(list,amount){const groups=list.map(c=>{
 const byLesson=c.lessons.map(l=>shuffle([...l.qids,...c.rids.filter(id=>BANK.get(id).lesson===l)]));
 return roundRobin(byLesson,amount).reverse();});return roundRobin(groups,amount);
}
function startExam(){if(mem.attempts.thi&&!mem.attempts.thi.ended){go('#lam/thi');return;}
 const list=examSelection(),amount=Number($('#examSize').value),minutes=Number($('#examTime').value);
 const fixed=fixedSet(),ids=fixed?fixed.ids:generateExam(list,amount);if(!amount||ids.length!==amount)return settingsChanged();
 createSession('thi',fixed?'Thi thử · '+fixed.key.toUpperCase():list.length===7?'Thi thử · Cả 7 chương':'Thi thử · Chương '+list.map(c=>c.n).join(', '),ids,{minutes});go('#lam/thi');
}
