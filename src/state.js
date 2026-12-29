const main=$('#main'),popup=$('#popup');
const KEY='sp1035.cnxhkh.v1',FORMAT='SP1035-1';
let active=null,canSave=true,timer,expiry,toastCancel;
const allIds=c=>c.lessons.flatMap(l=>l.qids);
const SETS=COURSE.sets;
const modes=new Map();
function addMode(key,path,name,ids,opts={}){modes.set(key,{key,path,name,ids,opts});}
function moreQuestions(key,questions){return questions.map(([target,stem,options,explain],i)=>{
 const id=key+'.'+(i+1); BANK.set(id,{id,lesson:lookup.get(target),stem,options,explain});return id;
});}
for(const c of CH){
 c.rids=moreQuestions('r'+c.n,c.review.map(([j,...q])=>[c.n+'.'+j,...q]));
 addMode('r'+c.n,'#tong-ket/'+c.n,'Tổng kết chương '+c.n+' · '+c.short,c.rids,{c:c.n,review:true});
 addMode('p'+c.n,'#luyen/'+c.n,'Luyện chương '+c.n+' · '+c.short,allIds(c),{c:c.n});
 for(const l of c.lessons)addMode('p'+l.id,pathOf(l,'luyen'),l.id+' · '+l.title,l.qids,{c:c.n,l:l.id});
}
for(const s of SETS){s.ids=moreQuestions(s.key,s.questions);addMode(s.key,'#bo/'+s.key,s.title,s.ids,{set:s.key});}
const QUIZZES=[[1,2,3],[4,5],[6,7]].map((chapters,i)=>{
 const key='quiz'+(i+1),name='Luyện quiz '+(i+1)+' · Chương '+chapters.join(', ');
 const ids=chapters.flatMap(n=>{const c=ch(n);return [...allIds(c),...c.rids];});
 const mode={key,path:'#quiz/'+(i+1),name,ids,opts:{quiz:i+1}};
 addMode(key,mode.path,name,ids,mode.opts);return mode;
});
const int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
function cleanInfo(o={}){
 const filtered=(xs,map)=>Array.isArray(xs)?[...new Set(xs.filter(x=>map.has(x)))]:[];
 const out={done:filtered(o.done,lookup),saved:filtered(o.saved,lookup),miss:filtered(o.miss,BANK),last:lookup.has(o.last)?o.last:null,stats:{},history:[]};
 for(const l of LES){const b=o.stats?.[l.id]?.best;if(int(b,0,l.qids.length))out.stats[l.id]={best:b};}
 for(const [k,m] of modes){if(m.opts.l)continue;const b=o.stats?.[k]?.best;if(int(b,0,m.ids.length))out.stats[k]={best:b};}
 if(Array.isArray(o.history))out.history=o.history.filter(h=>h&&typeof h.name==='string'&&h.name.length<=240&&int(h.when,1,8.64e15)&&int(h.total,1,BANK.size)&&int(h.score,0,h.total)).slice(0,60).map(h=>({name:h.name,score:h.score,total:h.total,test:h.test===true,when:h.when}));
 return out;
}
function validSession(k,a){
 const m=modes.get(k),ids=m?new Set(m.ids):null;
 if(!m&&!['sai','lai','thi'].includes(k))return false;
 if(!a||a.key!==k||!Array.isArray(a.items)||!int(a.index,0,a.items.length-1)||a.items.length>BANK.size||!int(a.start,1,8.64e15)||!int(a.ended,0,8.64e15)||typeof a.name!=='string'||a.name.length>240||!a.opts)return false;
 if(k==='thi'?(!int(a.opts.minutes,1,240)||a.limit!==a.start+a.opts.minutes*60000):a.limit!==null)return false;
 const uniq=new Set();
 for(const v of a.items){
  if(!v||!BANK.has(v.qid)||(ids&&!ids.has(v.qid))||uniq.has(v.qid)||!Array.isArray(v.order)||v.order.length!==4||![0,1,2,3].every(x=>v.order.includes(x))||!(v.answer===null||int(v.answer,0,3))||typeof v.flag!=='boolean')return false;
  uniq.add(v.qid);
 }
 if(m){a.opts=m.opts;a.name=m.name;}
 else if(k!=='thi')a.opts={};else a.opts={minutes:a.opts.minutes};
 return true;
}
function readMem(){
 let o={};try{o=JSON.parse(localStorage.getItem(KEY))||{};}catch{}
 const data={...cleanInfo(o),attempts:{}};
 for(const [k,a] of Object.entries(o.attempts||{}))if(validSession(k,a))data.attempts[k]=a;
 return data;
}
let mem=readMem();
function writeMem(){const was=canSave;try{localStorage.setItem(KEY,JSON.stringify(mem));canSave=true;}catch{canSave=false;}if(was!==canSave)showStatus();}
function openMode(key){const m=modes.get(key);if(!m)return go('#luyen');if(m.opts.c)chosen=m.opts.c;openAttempt(mem.attempts[key]||createSession(key,m.name,m.ids,m.opts));}
const badge=c=>`<span class="tag main">${doneCount(c)}/${c.lessons.length} mục đã học</span>`;
function sourceLink(id,page,label){const s=COURSE.sources[id];if(!s)return '';if(!COURSE.local)return `<span class="source-label">${esc(label||s.label)}</span>`;return `<a class="sourcelink" href="${esc(encodeURI(s.path).replaceAll('#','%23').replaceAll('?','%3F'))}${page?'#page='+page:''}" target="_blank" rel="noopener">${esc(label||s.label)} ${ic('ext',15)}</a>`;}
function srcLinks(l){return `<div class="sources"><span>Tra cứu</span>${sourceLink(10,l.slide,'PDF bài giảng · trang '+l.slides)}${l.pptSlides?sourceLink(l.pptSource,0,'PowerPoint chương '+l.n+' · slide '+l.pptSlides):''}${sourceLink(3,l.page-3,'Giáo trình từ trang '+l.page)}${l.id==='7.8'?sourceLink(1,0,'Bài viết mục 2.2')+sourceLink(2,0,'Ghi chú 2.2.1'):''}</div>`;}
function reviewLink(c,cls='btn soft'){
 const a=mem.attempts['r'+c.n];return link('#tong-ket/'+c.n,(a?(a.ended?'Kết quả tổng kết':'Tiếp tục tổng kết'):'Tổng kết · '+c.rids.length+' câu'),'target',cls);
}
const trainingCount=()=>CH.reduce((sum,c)=>sum+allIds(c).length,0);
const statusOf=k=>{const a=mem.attempts[k];return !a?'Chưa làm bài':a.ended?'Tốt nhất '+(mem.stats[k]?.best??score(a))+'/'+a.items.length:'Đang làm · '+answered(a)+'/'+a.items.length;};
