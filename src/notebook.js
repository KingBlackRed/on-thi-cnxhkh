function notebook(){frame('so-tay');title('Sổ tay');const wrong=mem.miss.map(x=>BANK.get(x)).filter(Boolean),articles=mem.saved.map(k=>lookup.get(k)).filter(Boolean);
 const groups=LES.map(l=>[l,wrong.filter(q=>q.lesson===l).length]).filter(([l,n])=>n);
 main.innerHTML=`<section class="shell slim"><div class="intro"><div class="kicker">Tiến độ cá nhân</div><h1>Sổ tay ôn tập</h1><p>Bạn đã học ${mem.done.length}/${LES.length} bài và từng trả lời đúng tất cả câu hỏi ở ${solvedCount()} bài.</p>${progress(mem.done.length,LES.length)}</div>
 <div class="panel"><div class="between"><h2>Câu cần ôn · ${wrong.length}</h2>${wrong.length?link('#luyen/sai','Luyện lại câu sai','reset','btn primary'):''}</div>${mem.attempts.lai&&!mem.attempts.lai.ended?link('#lam/lai','Làm tiếp bài luyện lại','quiz','textbtn'):''}<p class="subline">Những câu bạn làm sai hoặc bỏ trống sẽ ở đây cho đến khi bạn làm đúng và nộp lại.</p>${groups.map(([l,n])=>`<div class="lineitem"><span>${l.id} · ${esc(l.title)} <small>${n} câu</small></span>${link(pathOf(l),'Xem bài','book','textbtn')}</div>`).join('')||'<p class="empty">Chưa có câu cần ôn. <a href="#luyen">Chọn phần luyện tập</a></p>'}</div>
 ${pendingAttempts()}<div class="panel"><h2>Điểm tổng kết theo chương</h2>${reviewRows()}</div>
 <div class="panel"><h2>Bài đã lưu · ${articles.length}</h2>${articles.length?articles.map(l=>lessonRow(l)).join(''):'<p class="empty">Chọn “Lưu bài” ở cuối một bài giảng để mở lại từ đây.</p>'}</div>
 <div class="panel"><h2>Kết quả gần đây</h2>${historyView(false)}</div>
 <div class="panel"><h2>Dữ liệu trên thiết bị</h2><p class="subline">Tiến độ được lưu trong trình duyệt này. Muốn chuyển từ máy tính sang điện thoại, hoặc từ bản trên máy sang bản web, hãy chọn “Tải bản sao”. Trên thiết bị hoặc trang mới, chọn “Đọc bản sao” rồi mở tệp vừa tải. Bản sao không chứa bài đang làm dở.</p><div class="actions">${btn('export','Tải bản sao','save')}${btn('import','Đọc bản sao','reset')}<input type="file" id="restore" accept="application/json,.json" hidden></div></div></section>`;}
function historyView(onlyTest){const rows=mem.history.filter(h=>!onlyTest||h.test).slice(0,onlyTest?5:12);return rows.length?smallTable(['Lần nộp','Nội dung','Đúng'],rows.map(h=>[new Date(h.when).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),esc(h.name),h.score+'/'+h.total])):'<p class="empty">Chưa có lần nộp nào.</p>';}
function saveCopy(){const {attempts,...info}=mem;const b=new Blob([JSON.stringify({format:FORMAT,info},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='Tien-do-CNXHKH-SP1035.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
async function readCopy(file){if(!file)return;
 try{if(file.size>1024*1024)throw Error();const {format,info}=JSON.parse(await file.text());if(format!==FORMAT||!info||!['done','saved','miss','history'].every(k=>Array.isArray(info[k])))throw Error();
 const res=cleanInfo(info);
 ask('Dùng tiến độ trong bản sao?',`<p>Bản sao có ${res.done.length} mục đã học, ${res.saved.length} bài lưu và ${res.miss.length} câu cần ôn. Dữ liệu này sẽ thay thế sổ tay, các mốc đã học và lịch sử hiện tại. Bài đang làm vẫn được giữ.</p>`,'Dùng bản sao',()=>{Object.assign(mem,res);if(mem.attempts.sai?.ended)delete mem.attempts.sai;writeMem();render();toast('Đã khôi phục tiến độ.');});
 }catch{toast('Không đọc được bản sao. Chọn tệp JSON đã tải từ Sổ tay.');}}
function updateMark(action,id){const l=lookup.get(id);if(!l)return;
 const field=action==='done'?'done':'saved';toggle(mem[field],id);writeMem();
 const current=mem[field].includes(id);const node=document.getElementById('m'+id.replace('.','-'));
 $('.studyactions',node).outerHTML=controlsFor(l);$('[data-act="'+action+'"]',node).focus({preventScroll:true});
 if(field==='done'){const c=ch(l.n);$$('.reading .tag.main').forEach(el=>{el.textContent=doneCount(c)+'/'+c.lessons.length+' mục đã học';});const anchor=$('.toc a[data-target="'+l.id+'"]');if(anchor){$('svg',anchor)?.remove();if(current)anchor.insertAdjacentHTML('beforeend',ic('ok',16));}}
 toast(action==='done'?(current?'Đã học mục '+id+'.':'Đã bỏ dấu hoàn thành.'):(current?'Đã lưu vào Sổ tay.':'Đã bỏ lưu bài này.'));}
function pendingAttempts(){const activeRows=Object.values(mem.attempts).filter(a=>!a.ended).sort((a,b)=>b.start-a.start);if(!activeRows.length)return '';
 return `<div class="panel"><h2>Đang làm dở</h2>${activeRows.map(a=>`<div class="lineitem"><span>${esc(a.name)} <small>${answered(a)}/${a.items.length} câu</small></span>${link(modes.get(a.key)?.path||'#lam/'+a.key,'Tiếp tục','right','textbtn')}</div>`).join('')}</div>`;
}
