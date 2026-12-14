const L={
ky:{t:'Жоктоо дептери',n:'Аты-жөнү',add:'+ Киши кошуу',addr:'Дарек жана иш',p:'Келди (1)',h:'Жарым (0,5)',a:'Келген жок (0)',c:'Тазалоо',hp:'Саат жазуу',ok:'Сактоо',s:'Жөндөө',fd:'Толук күн (саат)',lg:'Тил',tt:'Жал',hol:'Майрам',nm:'Аты-жөнү',st:'Башталышы',sp:'Токтотуу күнү',d:['Дш','Шш','Шр','Бш','Жм','Иш','Жк'],cl:'Жабуу',max:'50 киши'},
ru:{t:'Журнал отметок',n:'Имя фамилия',add:'+ Добавить',addr:'Адрес и работа',p:'Пришёл (1)',h:'Пол-дня (0,5)',a:'Не пришёл (0)',c:'Очистить',hp:'Ввести часы',ok:'Сохранить',s:'Настройки',fd:'Полный день (часов)',lg:'Язык',tt:'Итого',hol:'Праздник',nm:'Имя фамилия',st:'Начало',sp:'Дата остановки',d:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],cl:'Закрыть',max:'50 человек'},
en:{t:'Attendance Book',n:'Full name',add:'+ Add person',addr:'Address and job',p:'Present (1)',h:'Half day (0.5)',a:'Absent (0)',c:'Clear',hp:'Enter hours',ok:'Save',s:'Settings',fd:'Full day (hours)',lg:'Language',tt:'Total',hol:'Holiday',nm:'Full name',st:'Start date',sp:'Stop date',d:['Mo','Tu','We','Th','Fr','Sa','Su'],cl:'Close',max:'50 people'},
tr:{t:'Yoklama Defteri',n:'Ad soyad',add:'+ Kişi ekle',addr:'Adres ve iş',p:'Geldi (1)',h:'Yarım gün (0,5)',a:'Gelmedi (0)',c:'Temizle',hp:'Saat yaz',ok:'Kaydet',s:'Ayarlar',fd:'Tam gün (saat)',lg:'Dil',tt:'Top.',hol:'Bayram',nm:'Ad soyad',st:'Başlangıç',sp:'Durdurma günü',d:['Pt','Sa','Ça','Pe','Cu','Ct','Pz'],cl:'Kapat',max:'50 kişi'}};

const NK='nt ta nd ntm who tx last dd came stp sh pr bg al pw pin pat rm en again wrong alb'.split(' ');
const NV={ky:'Эскертме|Бардык күн|Күнү|Убактысы|Ким|Эскертме|Акыркы күн|күн|иштей баштады|иштөөнү токтотту|Бөлүшүү|Басып чыгаруу|Фон|Ойготкуч|Сырсөз|PIN|Сызуу|Өчүрүү|Сырсөздү жазыңыз|Кайра жазыңыз|Ката|Жоктоону толтур!',
ru:'Заметки|Все дни|Дата|Время|Кто|Текст|Последний день|дн.|начал работу|прекратил работу|Поделиться|Печать|Фон|Будильник|Пароль|PIN|Узор|Удалить|Введите пароль|Повторите|Ошибка|Заполни отметки!',
en:'Notes|All days|Date|Time|Who|Note|Last day|days|started work|stopped work|Share|Print|Background|Alarm|Password|PIN|Pattern|Remove|Enter password|Repeat|Wrong|Fill attendance!',
tr:'Notlar|Toplam günler|Tarih|Saat|Kim|Not|Son gün|gün|işe geldi|çalışmayı durdurdu|Paylaş|Yazdır|Arka plan|Alarm|Şifre|PIN|Çizme|Kaldır|Şifre girin|Tekrar yazın|Hatalı|Yoklamayı doldur!'};
Object.keys(NV).forEach(l=>NV[l].split('|').forEach((v,i)=>L[l][NK[i]]=v));
const NK2='us wk cd yn out sy sa nf'.split(' '),NV2={ky:'Уста|Жумушчу|Код (сырсөз)|Атыңыз (аты-жөнү)|Чыгуу|Синхрон|Жумушчуларга баарын көрсөт|Табылган жок',ru:'Мастер|Работник|Код (пароль)|Ваше имя|Выйти|Синхр.|Показывать всё работникам|Не найдено',en:'Boss|Worker|Code (password)|Your name|Log out|Sync|Show all to workers|Not found',tr:'Usta|Çalışan|Kod (şifre)|Adınız|Çıkış|Senkron|Çalışanlara hepsini göster|Bulunamadı'};
Object.keys(NV2).forEach(l=>NV2[l].split('|').forEach((v,i)=>L[l][NK2[i]]=v));
const NK3='sv ob no oa all ar'.split(' '),NV3={ky:'Сактоо|Объекттер|+ Жаңы объект|Объекттин дареги|Бардык жумушчулар|Архив',ru:'Сохранить|Объекты|+ Новый объект|Адрес объекта|Все работники|Архив',en:'Save|Sites|+ New site|Site address|All workers|Archive',tr:'Kaydet|Şantiyeler|+ Yeni şantiye|Şantiye adresi|Tüm çalışanlar|Arşiv'};
Object.keys(NV3).forEach(l=>NV3[l].split('|').forEach((v,i)=>L[l][NK3[i]]=v));
const MN={ky:['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],en:['January','February','March','April','May','June','July','August','September','October','November','December'],tr:['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık']},YS={ky:' жыл',ru:' г.',en:'',tr:''};
const ld=k=>{const[y,m,d]=k.split('-');return S.lang==='ky'?(+d)+'-'+MN.ky[+m-1]+', '+y+'-жыл':(+d)+' '+MN[S.lang][+m-1]+' '+y+YS[S.lang]},lds=k=>{const[y,m,d]=k.split('-');return S.lang==='ky'?(+d)+'-'+MN.ky[+m-1]:(+d)+' '+MN[S.lang][+m-1]};
const wrange=(a,b)=>S.lang!=='ky'&&a.slice(0,7)===b.slice(0,7)?(+a.slice(8))+' – '+ld(b):lds(a)+' – '+ld(b);
const NK4='bk rs da'.split(' '),NV4={ky:'Папкага сактоо|Калыбына келтирүү|Баарын өчүрүү',ru:'Сохранить в папку|Восстановить|Удалить всё',en:'Save to folder|Restore|Delete all',tr:'Klasöre kaydet|Geri yükle|Hepsini sil'};
Object.keys(NV4).forEach(l=>NV4[l].split('|').forEach((v,i)=>L[l][NK4[i]]=v));
const NK5='ev ph pc pg'.split(' '),NV5={ky:'Баары|Сүрөт|Сүрөткө тартуу|Галереядан',ru:'Все|Фото|Сфотографировать|Из галереи',en:'All|Photo|Take photo|Gallery',tr:'Hepsi|Fotoğraf|Fotoğraf çek|Galeri'};
Object.keys(NV5).forEach(l=>NV5[l].split('|').forEach((v,i)=>L[l][NK5[i]]=v));
const NK6='wc lk'.split(' '),NV6={ky:'Жумушчулар үчүн код (бул объект)|Программага кирүү сырсөзү',ru:'Код для работников (этот объект)|Пароль входа в программу',en:'Worker code (this site)|App lock password',tr:'Çalışan kodu (bu şantiye)|Uygulama giriş şifresi'};
Object.keys(NV6).forEach(l=>NV6[l].split('|').forEach((v,i)=>L[l][NK6[i]]=v));
let lastErr='';
const KEY="AIzaSyDcdv7Oeye4gchLLknpCSrTA0AAGp7urN0",FB='https://firestore.googleapis.com/v1/projects/joktoo/databases/(default)/documents/',DP='projects/joktoo/databases/(default)/documents/ws/';
const nk=n=>n.trim().replace(/\s+/g,' '),wid=c=>'w'+[...c].map(x=>x.charCodeAt(0).toString(16)).join('');
let role=localStorage.getItem('ykr')||'',pt,bt,S;try{S=JSON.parse(localStorage.getItem('yk'))}catch(e){}
S=Object.assign({lang:'ky',hours:8,bg:'#FBF6E9',al:null,pw:null},S||{});
if(S.code&&S.objs&&S.objs.length)S.objs.forEach(o=>{if(!o.code){o.code=S.code;o.showAll=S.showAll}});
if(!S.objs){S.objs=(S.people&&S.people.length)?[{id:'o'+Date.now(),name:'',people:S.people,att:S.att||{},hol:S.hol||{},notes:S.notes||[],addr:S.addr||{}}]:[]}
if(role==='w'){try{const w=JSON.parse(localStorage.getItem('ykw'));if(w&&w.data)S=Object.assign(S,{objs:w.data.objs||[],hours:w.data.hours,showAll:w.data.showAll})}catch(e){}}
let off=0,view='main',D=null,pendingPhoto=null;
const $=s=>document.querySelector(s),save=()=>{if(role==='w')return;if(role==='u'&&hasCode()){S.dirty=1;clearTimeout(pt);pt=setTimeout(push,1500)}try{localStorage.setItem('yk',JSON.stringify(S))}catch(e){}toast(L[S.lang].sv+' ✓');if(role==='u'){clearTimeout(bt);bt=setTimeout(backup,2500)}};
const pd=n=>String(n).padStart(2,'0'),fmt=d=>d.getFullYear()+'-'+pd(d.getMonth()+1)+'-'+pd(d.getDate());
const show=k=>k.split('-').reverse().join('.'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=x=>String(Math.round(x*100)/100).replace('.',','),today=()=>fmt(new Date());
function dates(a,b){const r=[];const d=new Date(a+'T12:00'),e=new Date(b+'T12:00');while(d<=e){r.push(fmt(d));d.setDate(d.getDate()+1)}return r}
function week(){const d=new Date();d.setHours(12);d.setDate(d.getDate()-(d.getDay()+6)%7+off*7);return dates(fmt(d),(x=>(x.setDate(x.getDate()+6),fmt(x)))(new Date(d)))}
const ok=(p,k)=>(!p.start||k>=p.start)&&(!p.stop||k<=p.stop)&&!D.hol[k];
function val(v){if(!v)return 0;if(v[0]==='h')return parseFloat(v.slice(1))/S.hours;return parseFloat(v)||0}
const txt=v=>v[0]==='h'?String(v.slice(1)).replace('.',',')+'с':String(v).replace('.',',');
const mon=k=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()-(d.getDay()+6)%7);return fmt(d)},add7=k=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+7);return fmt(d)};
function wkSums(p,to){const r=[];if(!p.start||p.start>to)return r;let m=mon(p.start);while(m<=to){const e=dates(m,add7(m)).slice(0,7);let t=0;e.forEach(k=>{if(k<=to&&ok(p,k))t+=val(D.att[p.id+'|'+k])});r.push([m,e[6],t]);m=add7(m)}return r}
const total=(p,to)=>wkSums(p,to).reduce((a,x)=>a+x[2],0);
function lastDay(){const ks=Object.keys(D.att).map(k=>k.split('|')[1]).sort();const m=ks.length?ks[ks.length-1]:today();return m>today()?m:today()}
function toast(m){const e=$('#ts');if(!e)return;e.textContent=m;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,1200)}
const hasCode=()=>S.objs.some(o=>o.code),setD=()=>{D=S.objs.find(o=>o.id===S.cur)||S.objs[0]||null;if(D){S.cur=D.id;D.people=D.people||[];D.att=D.att||{};D.hol=D.hol||{};D.notes=D.notes||[];D.addr=D.addr||{}}},mkObj=n=>({id:'o'+Date.now(),name:n,people:[],att:{},hol:{},notes:[],addr:{}});
const back='<div style="display:flex;align-items:center;gap:8px;margin:12px 0"><button class="b g" data-a="home">‹</button><b style="font-size:19px">';
const svgShare='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8"><line x1="6" y1="12" x2="17" y2="6"/><line x1="6" y1="12" x2="17" y2="18"/><circle cx="6" cy="12" r="3"/><circle cx="17" cy="6" r="3"/><circle cx="17" cy="18" r="3"/></svg>';
const svgGear='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8.5" stroke-width="3" stroke-dasharray="2.2 2.2"/><circle cx="12" cy="12" r="6.5" stroke-width="2"/><circle cx="12" cy="12" r="2.5" stroke-width="2"/></svg>';
function render(){setD();if(!D)view='objs';document.body.style.background=S.bg;const f=view==='objs'?rObjs:view==='notes'?rNotes:view==='tot'?rTot:view==='arch'?rArch:rMain;let html;try{html=f()}catch(e){html='<pre style="white-space:pre-wrap;color:#B03A2E">'+esc(String(e&&e.message||e))+'</pre><button class="b" onclick="location.reload()">↻</button>'}$('#app').innerHTML=html;setTimeout(loadImgs,0)}
function rMain(){const T=L[S.lang],w=week(),nd=new Set(D.notes.map(n=>n.date));
let h='<div style="display:flex;align-items:center;gap:8px;margin:12px 0 6px">'+(role==='w'&&S.objs.length<2?'':'<button class="b g np" data-a="objs" style="padding:0 12px">‹</button>')+'</div><div class="np" style="display:flex;gap:8px;margin-bottom:8px">'+(role==='w'?'':'<button class="b" style="flex:1;background:#B03A2E" data-a="notes">'+T.nt+'</button>')+'<button class="b" style="flex:1" data-a="tot">'+T.ta+'</button><button class="b g" style="flex:1" data-a="arch">'+T.ar+'</button></div>';
h+='<div data-a="ren" style="text-align:center;font-weight:800;font-size:17px;margin:2px 0 8px">'+esc(D.name||'')+'</div>';
h+='<div class="np" style="display:flex;justify-content:space-between;align-items:center;font-weight:700;margin:8px 0;gap:6px"><button class="b g" data-a="prev">‹</button><span style="text-align:center;font-size:13px">'+wrange(w[0],w[6])+'</span><button class="b g" data-a="next">›</button></div>';
h+='<div class="r hd"><span>№</span><span class="nm">'+T.n+'</span>'+w.map((k,i)=>'<span data-hd="'+k+'" class="'+(i>4||D.hol[k]?'red':'')+'">'+T.d[i]+'<br>'+k.slice(8)+(nd.has(k)?'<i class="dot"></i>':'')+'</span>').join('')+'<span>'+T.tt+'</span></div>';
D.people.forEach((p,n)=>{let t=0;h+='<div class="r"><span>'+(n+1)+'</span><span class="nm" data-p="'+p.id+'">'+esc(p.name||'…')+'</span>';
w.forEach(k=>{if(D.hol[k]){h+='<span class="hol red">—</span>';return}
if(!ok(p,k)){h+='<span style="color:#aaa">·</span>';return}
const v=D.att[p.id+'|'+k];t+=val(v);const hn=D.notes.some(n=>n.who===p.id&&n.date===k);h+='<span class="cw"><span class="c '+(v?(v==='0'?'z':'v'):'')+'" data-c="'+p.id+'|'+k+'">'+(v?txt(v):'')+'</span>'+(hn?'<i class="dot2" data-nt="'+p.id+'|'+k+'"></i>':'')+'</span>'});
h+='<b style="color:#1F6F6B">'+num(t)+'</b></div>'});
h+=role==='w'?'<div class="np" style="display:flex;gap:8px;margin:12px 0"><button class="b" style="flex:1" data-a="sync">'+T.sy+'</button><button class="b g" data-a="out">'+T.out+'</button></div>':'<div class="np" style="display:flex;gap:8px;margin:12px 0"><button class="b g" data-a="save" style="padding:0 10px">'+T.sv+'</button><button class="b" style="flex:1" data-a="addp">'+(D.people.length>=50?T.max:T.add)+'</button><button class="b g" data-a="shall" aria-label="'+T.sh+'">'+svgShare+'</button><button class="b g" data-a="prt">'+T.pr+'</button><button class="b g" data-a="set" aria-label="'+T.s+'">'+svgGear+'</button></div>';
return h}
function rObjs(){const T=L[S.lang];let h=D?back+T.ob+'</b></div>':'<h1>'+T.ob+'</h1>';S.objs.forEach((o,i)=>{h+='<div class="nc" data-o="'+o.id+'" style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(o.name||('№'+(i+1)))+'</b>'+(role==='w'?'':'<span data-od="'+o.id+'" style="padding:8px 4px">✕</span>')+'</div>'});
return h+(role==='w'?'':'<button class="b" style="width:100%;margin:10px 0" data-a="newobj">'+T.no+'</button>'+(D?'':'<button class="b g" style="width:100%" data-a="out">'+T.out+'</button>'))}
function rNotes(){const T=L[S.lang];let h=back+T.nt+'</b></div>';
D.notes.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).forEach(n=>{const q=D.people.find(x=>x.id===n.who);
h+='<div class="nc"><div style="display:flex;justify-content:space-between;color:#B03A2E;font-weight:700;font-size:12px"><span>'+ld(n.date)+' '+n.time+'</span><span data-dn="'+n.id+'">✕</span></div><b>'+esc(q?q.name:'')+'</b><div>'+esc(n.text)+'</div>'+(n.img?'<img data-img="'+n.img+'" data-pv="'+n.img+'" style="width:100%;max-height:200px;object-fit:cover;border-radius:6px;margin-top:6px;background:#eee">':'')+'</div>'});
return h+'<button class="b" style="width:100%;background:#B03A2E;margin:10px 0" data-a="nadd">+ '+T.nt+'</button>'}
function rTot(){const T=L[S.lang],e=D.te||lastDay();let h=back+T.ta+'</b></div><div class="nc" style="display:flex;justify-content:space-between;align-items:center">'+T.last+' <input id="te" type="date" value="'+e+'" style="width:auto"></div>';let all=0,wk={};
const fw=x=>x[0].slice(8)+'.'+x[0].slice(5,7)+'–'+x[1].slice(8)+'.'+x[1].slice(5,7);
D.people.forEach(p=>{const ws=wkSums(p,e),t=ws.reduce((a,x)=>a+x[2],0);all+=t;ws.forEach(x=>wk[x[0]]=[x,(wk[x[0]]?wk[x[0]][1]:0)+x[2]]);
h+='<div class="nc"><div style="display:flex;justify-content:space-between;align-items:center"><div><b>'+esc(p.name)+'</b>'+(p.stop?'<div class="red" style="font-size:11px">'+ld(p.stop)+' '+T.stp+'</div>':'')+'</div><div style="display:flex;gap:10px;align-items:center"><b style="font-size:17px;color:#1F6F6B">'+num(t)+' '+T.dd+'</b><button class="b g" style="padding:0 10px" data-sh="'+p.id+'">'+svgShare+'</button></div></div><div class="wk">'+ws.map(x=>'<span>'+fw(x)+': <b>'+num(x[2])+'</b></span>').join('')+'</div></div>'});
h+='<div class="nc" style="border-left-color:#1F6F6B"><div style="display:flex;justify-content:space-between"><b>'+T.all+'</b><b style="font-size:18px;color:#1F6F6B">'+num(all)+' '+T.dd+'</b></div><div class="wk">'+Object.keys(wk).sort().map(k=>'<span>'+fw(wk[k][0])+': <b>'+num(wk[k][1])+'</b></span>').join('')+'</div></div>';
return h+'<button class="b" style="width:100%;margin:10px 0" data-a="shtot">'+T.sh+'</button>'}
function rArch(){const T=L[S.lang],e=lastDay(),wk={};const has=new Set(Object.keys(D.att).map(k=>mon(k.split('|')[1])));
D.people.forEach(p=>wkSums(p,e).forEach(x=>{if(has.has(x[0]))wk[x[0]]=[x,(wk[x[0]]?wk[x[0]][1]:0)+x[2]]}));
let h=back+T.ar+'</b></div>';
Object.keys(wk).sort().reverse().forEach(k=>{const x=wk[k][0];h+='<div class="nc" data-wk="'+x[0]+'" style="display:flex;justify-content:space-between;align-items:center;border-left-color:#1F6F6B"><b>'+wrange(x[0],x[1])+'</b><span style="display:flex;gap:10px;align-items:center"><b style="color:#1F6F6B">'+num(wk[k][1])+' '+T.dd+'</b>'+(role==='w'?'':'<button class="b g" style="padding:0 10px;min-height:36px;color:#B03A2E" data-dw="'+x[0]+'">'+T.rm+'</button>')+'</span></div>'});
if(role!=='w'&&Object.keys(wk).length)h+='<button class="b" style="width:100%;margin:10px 0;background:#B03A2E" data-a="delall">'+T.da+'</button>';return h}
function newObjModal(){const T=L[S.lang];modal('<label>'+T.oa+'</label><input id="on" autocomplete="off"><button class="b" data-a="saveobj">'+T.ok+'</button>')}
const FSd='Joktoo deptery',FSx=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Filesystem;
async function backup(){const F=FSx();if(!F||role!=='u')return false;const keep=D;
try{try{await F.requestPermissions()}catch(e){}
const wf=(p,d)=>F.writeFile({path:FSd+'/'+p,data:d,directory:'DOCUMENTS',encoding:'utf8',recursive:true});
const all=JSON.parse(JSON.stringify(S));delete all.pw;await wf('all.json',JSON.stringify(all));
for(const o of S.objs){const nm=((o.name||'obj').replace(/[\\/:*?"<>|]/g,'_').slice(0,40))||o.id;D=o;
await wf(nm+'.json',JSON.stringify(o));
await wf(nm+'.txt',(o.name||'')+'\n\n'+o.people.map(p=>pText(p,lastDay())).join('\n\n'))}
D=keep;return true}catch(e){D=keep;return false}}
async function restore(){const F=FSx(),T=L[S.lang];if(!F)return alert(T.nf);
try{try{await F.requestPermissions()}catch(e){}
const r=await F.readFile({path:FSd+'/all.json',directory:'DOCUMENTS',encoding:'utf8'});const d=JSON.parse(r.data);if(!d.objs)throw 0;
if(!confirm(T.rs+'?'))return;S=Object.assign({},d,{pw:S.pw});save();view='main';render();toast(T.rs+' ✓')}catch(e){alert(T.nf)}}
async function push(){lastErr='';if(role!=='u'||!hasCode())return false;if(!navigator.onLine){lastErr='offline';return false}const mk=(id,d)=>({update:{name:DP+id,fields:{data:{stringValue:JSON.stringify(d)}}}});
const slim=(o,ps)=>{const at={};ps.forEach(p=>{for(const k in o.att)if(k.startsWith(p.id+'|'))at[k]=o.att[k]});return{id:o.id,name:o.name,people:ps,att:at,hol:o.hol,addr:o.addr}};
const wr=[];S.objs.filter(o=>o.code).forEach(o=>{const names=new Set(o.people.filter(p=>p.name).map(p=>nk(p.name)));
names.forEach(n=>wr.push(mk(wid(o.code+'|'+n),{hours:S.hours,showAll:!!o.showAll,objs:[slim(o,o.people.filter(p=>p.name&&nk(p.name)===n))]})));
wr.push(mk(wid(o.code),o.showAll?{hours:S.hours,showAll:true,objs:[slim(o,o.people)]}:{}))});
try{const r=await fetch(FB+':commit?key='+KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({writes:wr})});if(r.ok){S.dirty=0;localStorage.setItem('yk',JSON.stringify(S));return true}lastErr='HTTP '+r.status}catch(e){lastErr=String(e&&e.message||e)}return false}
async function gd(id){const r=await fetch(FB+'ws/'+id+'?key='+KEY);if(r.status===404)return null;if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();return JSON.parse(j.fields.data.stringValue)}
async function fetchW(code,name){let d=await gd(wid(code+'|'+nk(name)));if(d&&d.showAll){const a=await gd(wid(code));if(a&&a.objs)d=a}return d&&d.objs?d:null}
async function doSync(q){const T=L[S.lang];let g=false;if(role==='u'){if(!hasCode()){if(!q)alert(T.cd);return}g=await push()}
else if(role==='w'){const w=JSON.parse(localStorage.getItem('ykw')||'null');if(w){let d=null;try{d=await fetchW(w.code,w.name)}catch(e){lastErr=String(e&&e.message||e)}if(d){localStorage.setItem('ykw',JSON.stringify({code:w.code,name:w.name,data:d}));S=Object.assign(S,{objs:d.objs,hours:d.hours,showAll:d.showAll});render();g=true}}}
if(!q)alert(T.sy+(g?' ✓':' ✗ '+lastErr))}
function showRole(){const T=L[S.lang],el=$('#rl');el.style.display='flex';el.innerHTML='<h1>'+T.t+'</h1><button class="b" data-a="roleu">'+T.us+'</button><button class="b" style="background:#2B2A28" data-a="rolew">'+T.wk+'</button>'}
function wForm(){const T=L[S.lang];$('#rl').innerHTML='<h1>'+T.wk+'</h1><input id="wn" placeholder="'+T.nm+'" autocomplete="off"><input id="wc" type="password" placeholder="'+T.pw+'" autocomplete="off"><button class="b" data-a="wgo">'+({ky:'Кирүү',ru:'Войти',en:'Log in',tr:'Giriş'})[S.lang]+'</button>'}
async function wLogin(){const T=L[S.lang],code=$('#wc').value.trim(),name=$('#wn').value.trim();let d=null;if(code&&name){try{d=await fetchW(code,name)}catch(e){alert('✗ '+String(e&&e.message||e));return}}if(!d){alert(T.nf);return}localStorage.setItem('ykw',JSON.stringify({code,name,data:d}));localStorage.setItem('ykr','w');location.reload()}
const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open('ykp',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
function compress(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const sc=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.7))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(f)})}
async function putPhoto(id,du){const d=await idb();await new Promise((res,rej)=>{const t=d.transaction('p','readwrite');t.objectStore('p').put(du,id);t.oncomplete=res;t.onerror=()=>rej(t.error)});
try{const F=FSx();if(F)await F.writeFile({path:FSd+'/photos/'+id+'.jpg',data:du.split(',')[1],directory:'DOCUMENTS',recursive:true})}catch(e){}}
async function getPhoto(id){try{const d=await idb();const v=await new Promise((res,rej)=>{const q=d.transaction('p').objectStore('p').get(id);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});if(v)return v;const F=FSx();if(F){const r=await F.readFile({path:FSd+'/photos/'+id+'.jpg',directory:'DOCUMENTS'});return 'data:image/jpeg;base64,'+r.data}}catch(e){}const n=D&&D.notes.find(x=>x.img===id&&x.imgd);return n?n.imgd:null}
function loadImgs(){const l=document.querySelectorAll?document.querySelectorAll('img[data-img]'):[];l.forEach(async im=>{const d=await getPhoto(im.dataset.img);if(d)im.src=d})}
async function saveNote(){const T=L[S.lang],n={id:'n'+Date.now(),date:$('#nd').value,time:$('#nt').value,who:$('#nw').value,text:$('#ntx').value};
if(pendingPhoto){try{const du=await compress(pendingPhoto);n.img='ph'+Date.now();try{await putPhoto(n.img,du)}catch(e){n.imgd=du}}catch(e){alert('✗ '+T.ph)}pendingPhoto=null}
D.notes.push(n);save();close()}
function dayModal(k){const T=L[S.lang],b=(m,l,g)=>'<button class="b'+(g?' g':'')+'" data-bm="'+m+'" data-bd="'+k+'">'+T.ev+': '+l+'</button>';
modal('<b>'+ld(k)+'</b>'+b('1',T.p)+b('0.5',T.h)+b('0',T.a)+'<input id="bhv" type="number" inputmode="decimal" placeholder="'+T.hp+'">'+b('h',T.hp)+b('x',T.c,1)+'<button class="b g" style="color:#B03A2E" data-a="hol" data-bd="'+k+'">'+T.hol+(D.hol[k]?' ✓':'')+'</button>')}
function modal(h){$('#m').innerHTML='<div><div style="text-align:right;margin:-6px 0 -2px"><span data-a="mclose" style="font-size:24px;padding:4px 12px">✕</span></div>'+h+'</div>';$('#m').style.display='flex';setTimeout(loadImgs,0)}
const close=()=>{$('#m').style.display='none';render()};
function pText(p,e){const T=L[S.lang];let t=p.name+'\n'+(p.start?show(p.start)+' '+T.came+'\n':'')+T.tt+': '+num(total(p,e))+' '+T.dd;if(p.stop)t+='\n'+show(p.stop)+' '+T.stp;return t}
async function share(t){try{const C=window.Capacitor&&Capacitor.Plugins;if(C&&C.Share)return await C.Share.share({text:t});if(navigator.share)return await navigator.share({text:t})}catch(e){}prompt('',t)}
async function setAlarm(){const N=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;if(!N)return;try{await N.cancel({notifications:[{id:1}]});if(S.al&&S.al.on){await N.requestPermissions();const[h,m]=S.al.t.split(':').map(Number);await N.schedule({notifications:[{id:1,title:L[S.lang].t,body:L[S.lang].alb,schedule:{on:{hour:h,minute:m},allowWhileIdle:true}}]})}}catch(e){}}
function ask(type,title,cb,cc){const el=$('#lk');el.style.display='flex';let s='';
const done=()=>{const x=s;s='';cb(x)};
if(type==='pin'){const dots=()=>'●'.repeat(s.length)+'○'.repeat(4-s.length);
const draw=()=>{el.innerHTML='<h2>'+title+'</h2><div id="dt" style="font-size:28px;letter-spacing:8px">'+dots()+'</div><div class="kp">'+[1,2,3,4,5,6,7,8,9,'x',0,'✕'].map(k=>'<button data-k="'+k+'">'+(k==='x'?'':k)+'</button>').join('')+'</div>'+(cc?'<button class="b g" data-a="lkx">✕</button>':'')};
draw();el.onclick=e=>{const k=e.target.dataset.k;if(k===undefined)return;if(k==='✕')s=s.slice(0,-1);else if(k!=='x')s+=k;draw();if(s.length===4)setTimeout(done,150)}}
else{el.innerHTML='<h2>'+title+'</h2><div id="pat">'+[1,2,3,4,5,6,7,8,9].map(i=>'<i data-d="'+i+'"></i>').join('')+'</div>'+(cc?'<button class="b g" data-a="lkx">✕</button>':'');el.onclick=null;
const pt=$('#pat');const mv=e=>{const t=e.touches[0],x=document.elementFromPoint(t.clientX,t.clientY);if(x&&x.dataset.d&&!s.includes(x.dataset.d)){s+=x.dataset.d;x.classList.add('on')}e.preventDefault()};
pt.ontouchstart=mv;pt.ontouchmove=mv;pt.ontouchend=()=>{if(s.length>=4)done();else{s='';pt.querySelectorAll('.on').forEach(i=>i.classList.remove('on'))}}}}
const unlockUI=()=>{if(!S.pw){$('#lk').style.display='none';return}const T=L[S.lang];ask(S.pw.type,T.en,x=>{if(x===S.pw.v)$('#lk').style.display='none';else{alert(T.wrong);unlockUI()}})};
function setPw(type){const T=L[S.lang];$('#m').style.display='none';ask(type,T.en,a=>ask(type,T.again,b=>{if(a===b){S.pw={type,v:a};save()}else alert(T.wrong);$('#lk').style.display='none'},1),1)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a],[data-c],[data-p],[data-hd],[data-m],[data-bg],[data-nt],[data-dn],[data-od],[data-dw],[data-sh],[data-o],[data-wk],[data-bm],[data-pv]')||e.target,T=L[S.lang];
if(t.id==='m')return close();
const a=t.dataset.a,c=t.dataset.c,p=t.dataset.p,hd=t.dataset.hd,m=t.dataset.m,b=t.closest&&t.closest('[data-a]');
if(a==='roleu'){role='u';localStorage.setItem('ykr','u');$('#rl').style.display='none';render();if(!S.objs.length)newObjModal()}
else if(a==='rolew')wForm();else if(a==='wgo')wLogin();else if(a==='sync')doSync();
else if(a==='out'){localStorage.removeItem('ykr');localStorage.removeItem('ykw');location.reload()}
else if(role==='w'&&!['prev','next','home','tot','shall','shtot','objs','arch'].includes(a)&&!t.closest('[data-sh]')&&!t.closest('[data-o]')&&!t.closest('[data-wk]')){}
else if(a==='mclose')close();else if(a==='lkx'){$('#lk').style.display='none'}
else if(t.closest('#lk'))return;
else if(a==='prev'){off--;render()}else if(a==='next'){off++;render()}
else if(a==='home'){view='main';render()}else if(a==='notes'){view='notes';render()}else if(a==='tot'){view='tot';render()}
else if(a==='objs'){view='objs';render()}
else if(a==='arch'){view='arch';render()}
else if(t.dataset.dw){if(confirm(T.rm+'?')){const m=t.dataset.dw,ds=dates(m,add7(m)).slice(0,7);for(const k in D.att){if(ds.includes(k.split('|')[1]))delete D.att[k]}save();render()}}
else if(a==='delall'){if(confirm(T.da+'?')){D.att={};save();render()}}
else if(t.closest('[data-wk]')){const m=t.closest('[data-wk]').dataset.wk;off=Math.round((new Date(m+'T12:00')-new Date(mon(today())+'T12:00'))/604800000);view='main';render()}
else if(a==='newobj')newObjModal();
else if(a==='saveobj'){const n=$('#on').value.trim();if(!n)return;const o=mkObj(n);S.objs.push(o);S.cur=o.id;view='main';save();close()}
else if(t.dataset.od){if(confirm(T.rm+'?')){S.objs=S.objs.filter(o=>o.id!==t.dataset.od);save();render()}}
else if(t.closest('[data-o]')){S.cur=t.closest('[data-o]').dataset.o;view='main';render()}
else if(a==='ren')modal('<label>'+T.oa+'</label><input id="rn" value="'+esc(D.name||'')+'"><button class="b" data-a="saveren">'+T.ok+'</button>');
else if(a==='saveren'){D.name=$('#rn').value.trim();save();close()}
else if(a==='save'){save();clearTimeout(pt);if(hasCode())push().then(g=>alert('☁ '+(g?'✓':'✗ '+lastErr)));else toast(T.wc+' ?')}
else if(a==='bk'){backup().then(g=>alert(g?'Documents/'+FSd:'✗'))}
else if(a==='rs')restore();
else if(a==='hol'){const k=t.dataset.bd;D.hol[k]?delete D.hol[k]:D.hol[k]=1;save();close()}
else if(a==='prt'){const PP=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.PrintPlugin;if(PP)PP.print();else window.print()}
else if(a==='shall')share(week().length&&(show(week()[0])+' – '+show(week()[6])+'\n\n'+D.people.map(p=>pText(p,week()[6])).join('\n\n')));
else if(a==='shtot')share(D.people.map(p=>pText(p,D.te||lastDay())).join('\n\n'));
else if(t.closest('[data-sh]')){const q=D.people.find(x=>x.id===t.closest('[data-sh]').dataset.sh);share(pText(q,D.te||lastDay()))}
else if(a==='addp'&&D.people.length<50){const q={id:'p'+Date.now(),name:'',start:week()[0]};D.people.push(q);save();render();editP(q.id)}
else if(a==='set')modal('<label>'+T.fd+'</label><input id="hrs" type="number" inputmode="decimal" value="'+S.hours+'"><label>'+T.lg+'</label><select id="lg">'+Object.keys(L).map(k=>'<option value="'+k+'"'+(k===S.lang?' selected':'')+'>'+L[k].t+'</option>').join('')+'</select><label>'+T.bg+'</label><div style="display:flex;gap:8px">'+['#FBF6E9','#E3F0FF','#E6F5E8','#FFF0DC','#F3E6FA','#EDEDED'].map(c=>'<span class="sw" data-bg="'+c+'" style="background:'+c+(c===S.bg?';outline:3px solid #1F6F6B':'')+'"></span>').join('')+'</div><label>'+T.al+'</label><div style="display:flex;gap:8px"><select id="aon" style="width:auto"><option value="0">—</option><option value="1"'+(S.al&&S.al.on?' selected':'')+'>ON</option></select><input id="at" type="time" value="'+(S.al?S.al.t:'08:00')+'"></div><label>'+T.lk+' ('+(S.pw?(S.pw.type==='pin'?T.pin:T.pat):'—')+')</label><div style="display:flex;gap:8px"><button class="b g" style="flex:1" data-a="pwpin">'+T.pin+'</button><button class="b g" style="flex:1" data-a="pwpat">'+T.pat+'</button><button class="b g" style="flex:1" data-a="pwrm">'+T.rm+'</button></div><label>'+T.wc+'</label><input id="uc" value="'+esc(D.code||'')+'"><select id="sh"><option value="0">'+T.sa+': —</option><option value="1"'+(D.showAll?' selected':'')+'>'+T.sa+': ON</option></select><button class="b g" data-a="bk">'+T.bk+'</button><button class="b g" data-a="rs">'+T.rs+'</button><button class="b g" data-a="out">'+T.out+'</button><button class="b" data-a="saveset">'+T.ok+'</button>');
else if(t.dataset.bg){S.bg=t.dataset.bg;save();document.body.style.background=S.bg;t.parentNode.querySelectorAll('.sw').forEach(x=>x.style.outline='');t.style.outline='3px solid #1F6F6B'}
else if(a==='saveset'){S.hours=parseFloat($('#hrs').value)||8;S.lang=$('#lg').value;S.al={on:$('#aon').value==='1',t:$('#at').value||'08:00'};D.code=($('#uc').value||'').trim();D.showAll=$('#sh').value==='1';save();setAlarm();close()}
else if(a==='pwpin')setPw('pin');else if(a==='pwpat')setPw('pat');else if(a==='pwrm'){S.pw=null;save()}
else if(a==='nadd')modal('<label>'+T.nd+'</label><input id="nd" type="date" value="'+today()+'"><label>'+T.ntm+'</label><input id="nt" type="time" value="'+new Date().toTimeString().slice(0,5)+'"><label>'+T.who+'</label><select id="nw">'+D.people.map(q=>'<option value="'+q.id+'">'+esc(q.name)+'</option>').join('')+'</select><label>'+T.tx+'</label><textarea id="ntx" rows="4" style="border:1.5px solid #8A8577;border-radius:8px;padding:10px"></textarea><div style="display:flex;gap:8px"><button class="b g" style="flex:1" data-a="pick1">'+T.pc+'</button><button class="b g" style="flex:1" data-a="pick2">'+T.pg+'</button></div><input id="nph1" type="file" accept="image/*" capture="environment" style="display:none"><input id="nph2" type="file" accept="image/*" style="display:none"><div id="phinfo" style="font-size:12px;color:#1F6F6B"></div><button class="b" data-a="savenote">'+T.ok+'</button>');
else if(a==='savenote')saveNote();
else if(a==='pick1')$('#nph1').click();
else if(a==='pick2')$('#nph2').click();
else if(t.dataset.dn){D.notes=D.notes.filter(n=>n.id!==t.dataset.dn);save();render()}
else if(t.dataset.nt){const q=t.dataset.nt.split('|');modal('<b>'+ld(q[1])+'</b>'+D.notes.filter(n=>n.who===q[0]&&n.date===q[1]).map(n=>'<div class="nc"><b>'+n.time+'</b><div>'+esc(n.text)+'</div>'+(n.img?'<img data-img="'+n.img+'" data-pv="'+n.img+'" style="width:100%;border-radius:6px;margin-top:6px">':'')+'</div>').join(''))}
else if(t.dataset.bm!==undefined){const k=t.dataset.bd,m=t.dataset.bm;D.people.forEach(p=>{if(!ok(p,k))return;const key=p.id+'|'+k;if(m==='x')delete D.att[key];else if(m==='h'){const v=parseFloat($('#bhv').value);if(v>0)D.att[key]='h'+v}else D.att[key]=m});save();close()}
else if(t.dataset.pv)modal('<img data-img="'+t.dataset.pv+'" style="width:100%;border-radius:8px">');
else if(c)cellModal(c);
else if(p)editP(p);
else if(hd)dayModal(hd)
else if(m!==undefined){const k=t.dataset.k;if(m==='x')delete D.att[k];else if(m==='h'){const v=parseFloat($('#hv').value);if(v>0)D.att[k]='h'+v}else D.att[k]=m;save();close()}
else if(a==='savep'){const q=D.people.find(x=>x.id===t.dataset.id);q.name=$('#pn').value;q.start=$('#ps').value;q.stop=$('#pe').value;save();close()}
else if(a==='delp'){D.people=D.people.filter(x=>x.id!==t.dataset.id);save();close()}});
document.addEventListener('change',e=>{if(e.target.id==='nph1'||e.target.id==='nph2'){pendingPhoto=e.target.files&&e.target.files[0]||null;const i=$('#phinfo');if(i)i.textContent=pendingPhoto?('📷 '+pendingPhoto.name):''}if(e.target.id==='te'){D.te=e.target.value;save();render()}});
function cellModal(k){const T=L[S.lang];const b=(m,l,g)=>'<button class="b'+(g?' g':'')+'" data-m="'+m+'" data-k="'+k+'">'+l+'</button>';
modal('<b>'+show(k.split('|')[1])+'</b>'+b('1',T.p)+b('0.5',T.h)+b('0',T.a)+'<input id="hv" type="number" inputmode="decimal" placeholder="'+T.hp+'">'+b('h',T.ok)+b('x',T.c,1))}
function editP(id){const T=L[S.lang],q=D.people.find(x=>x.id===id);
modal('<label>'+T.nm+'</label><input id="pn" value="'+esc(q.name)+'"><label>'+T.st+'</label><input id="ps" type="date" value="'+(q.start||'')+'"><label>'+T.sp+'</label><input id="pe" type="date" value="'+(q.stop||'')+'"><button class="b" data-a="savep" data-id="'+id+'">'+T.ok+'</button><button class="b g" data-a="delp" data-id="'+id+'" style="color:#B03A2E">✕</button>')}
try{view=role==='w'&&S.objs.length>1?'objs':'main';render();if(role==='u'&&!S.objs.length)newObjModal();if(!role)showRole();else if(role==='u'){unlockUI();setAlarm();if(S.dirty)push()}else doSync(1)}catch(e){toast('⚠ '+(e&&e.message))}
window.addEventListener('online',()=>{if(role==='u'&&S.dirty)push()});
window.onerror=m=>{try{toast('⚠ '+m)}catch(e){}};
let atm;document.addEventListener('input',e=>{if(e.target.id==='addr'&&D){D.addr[week()[0]]=e.target.value;clearTimeout(atm);atm=setTimeout(save,700)}});
try{const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A)A.addListener('backButton',()=>{
if($('#lk').style.display==='flex')return;
if($('#m').style.display==='flex'){close();return}
if($('#rl').style.display==='flex'){if($('#wc'))showRole();else A.exitApp();return}
if(view!=='main'&&D){view='main';render();return}
A.exitApp()})}catch(e){}
