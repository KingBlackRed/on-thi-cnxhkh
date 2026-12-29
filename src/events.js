function runAction(b){const {act,id,n,i}=b.dataset;
 if(act==='choose'){chosen=Number(n);const quiz=location.hash.startsWith('#luyen');
 $$('.chapchoice').forEach(q=>q.setAttribute('aria-pressed',q===b));$('.chapterview').outerHTML=listSection(quiz);
 setChapterPath(quiz);
 if($('#pickChapter'))$('#pickChapter').value=chosen;
 if(matchMedia('(max-width:900px)').matches)b.scrollIntoView({block:'nearest',inline:'nearest'});return;}
 if(act==='clearFind'){$('#find').value='';filterTopics('');$('#find').focus();return;}
 if(act==='print'){window.print();return;}
 if(act==='top'){jumptop();return;}
 if(act==='done'||act==='save')return updateMark(act,id);

 if(act==='startExam')return startExam();
 if(act==='import'){$('#restore').value='';$('#restore').click();return;}
 if(act==='export')return saveCopy();
 if(!active)return;if(act==='retry'||act==='retryWrong')return retry(act==='retryWrong');
 if(active.ended)return;
 if(active.limit&&Date.now()>=active.limit){finish(active,true);return;}
 const x=active.items[active.index];switch(act){
 case 'jumpBoard':$('.quizside').scrollIntoView({block:'start'});$('.quizside').focus({preventScroll:true});return;case 'submit':return askSubmit();case 'prev':return gotoItem(active.index-1);case 'next':return gotoItem(active.index+1);case 'pick':return gotoItem(Number(i));
 case 'blank':return jumpWhere(false);case 'flagNext':return jumpWhere(true);case 'deselect':return setAnswer(null);
 case 'flag':x.flag=!x.flag;b.outerHTML=flagButton(x);$('[data-act="flag"]').focus({preventScroll:true});refreshPick();break;}}
main.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)runAction(b);});
main.addEventListener('input',e=>{const input=e.target;if(input.id==='find')filterTopics(input.value);});
main.addEventListener('change',e=>{const input=e.target;
 if(input.name==='ans')setAnswer(Number(input.value));
 if(input.id==='restore')readCopy(input.files[0]);
 if(input.id==='pickChapter'){
    chosen=Number(input.value);const quiz=location.hash.startsWith('#luyen');
    $$('.chapchoice').forEach(q=>q.setAttribute('aria-pressed',Number(q.dataset.n)===chosen));$('.chapterview').outerHTML=listSection(quiz);
    setChapterPath(quiz);
 }
 if(input.id==='jumpChapter')go('#bai/'+input.value+'/1');
 if(input.id==='reviewFilter'){const pick=input.value;let visible=0;$$('.reviewcard').forEach(card=>{card.hidden=pick==='wrong'?!card.classList.contains('wrong'):pick==='flag'?card.dataset.flag!=='true':false;if(!card.hidden)visible++;});$('#noMatching').hidden=!!visible;}});
document.addEventListener('keydown',e=>{if(!active||active.ended||popup.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 if(/^[1-4]$/.test(e.key)){e.preventDefault();setAnswer(Number(e.key)-1);}
 if(e.key.toLowerCase()==='f'){e.preventDefault();runAction($('[data-act="flag"]'));}
 if(['ArrowLeft','ArrowRight'].includes(e.key)&&e.target.type!=='radio'){e.preventDefault();gotoItem(active.index+(e.key==='ArrowLeft'?-1:1));}});
$('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView();});
window.addEventListener('hashchange',render);window.addEventListener('pageshow',tick);document.addEventListener('visibilitychange',tick);
function setChapterPath(quiz){history.replaceState(null,'',(quiz?'#luyen/muc-luc/':'#tong-quan/')+chosen);const quick=$('.quick a[href^="#on-nhanh"]');if(quick)quick.href='#on-nhanh/'+chosen;const sheet=$('.intro a[href^="#phieu"]');if(sheet)sheet.href='#phieu/'+chosen;}
function render(){
 if(popup.open)popup.close();clearInterval(timer);clearTimeout(expiry);active=null;
 const [page,num,unit,sub]=location.hash.slice(1).split('/');
 const c=/^[1-7]$/.test(num)?ch(num):null,l=c&&unit?lookup.get(c.n+'.'+unit):null;
 let target=null;
 if(page==='bai'&&c&&unit==='muc'&&lookup.has(c.n+'.'+sub)){
   lessonView(c);target=document.getElementById('m'+c.n+'-'+sub);mem.last=c.n+'.'+sub;writeMem();
 }else if(page==='bai'&&c&&(!unit||l))lessonView(c,l);
 else if(page==='phieu'&&c&&(!unit||l||unit==='tong-ket'))paperPage(unit==='tong-ket'?'r'+c.n:'p'+(l?l.id:c.n));
 else if(page==='phieu'&&num==='bo'&&modes.get(unit)?.opts.set)paperPage(unit);
 else if(page==='phieu'&&num==='quiz'&&/^[1-3]$/.test(unit))paperPage('quiz'+unit);
 else if(page==='luyen'&&num==='sai')loadMistakes();
 else if(page==='luyen'&&c&&(!unit||l))openMode('p'+(l?l.id:c.n));
 else if(page==='luyen'){if(num==='muc-luc'&&/^[1-7]$/.test(unit))chosen=Number(unit);indexPage(true);}
 else if(page==='on-nhanh'&&c)recall(c);
 else if(page==='tong-ket'&&c)openMode('r'+c.n);
 else if(page==='bo'&&modes.get(num)?.opts.set)openMode(num);
 else if(page==='quiz'&&/^[1-3]$/.test(num))openMode('quiz'+num);
 else if(page==='cac-bo'||page==='bo-de')setsPage(page==='bo-de');
 else if(page==='thi')examIntro(num);
 else if(page==='lam'&&['thi','lai','sai'].includes(num))openAttempt(mem.attempts[num]);
 else if(page==='so-tay')notebook();
 else if(page==='huong-dan')helpView();
 else {if(c)chosen=c.n;indexPage();}
 const ongoing=mem.attempts.thi;
 if(ongoing&&!ongoing.ended)expiry=setTimeout(tick,Math.min(2147483647,Math.max(0,ongoing.limit-Date.now()+30)));
 jumptop();if(target){target.scrollIntoView({block:'start'});const a=$('.toc a[data-target="'+mem.last+'"]');if(a)a.setAttribute('aria-current','location');}
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
writeMem();render();
