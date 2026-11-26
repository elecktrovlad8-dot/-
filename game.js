const LOCS=[
 {id:'podslushano',name:'Канал «Подслушано»',type:'online',ico:'📢',file:'podslushano'},
 {id:'chat',name:'Классный чат 8 «Б»',type:'online',ico:'💬',file:'class-chat'},
 {id:'cafeteria',name:'Столовая',type:'offline',ico:'🍽️',file:'cafeteria'},
 {id:'locker',name:'Раздевалка и коридор',type:'offline',ico:'🚪',file:'locker-room'},
 {id:'gym',name:'Спортзал',type:'offline',ico:'🏀',file:'gym'},
 {id:'teachers',name:'Учительская',type:'offline',ico:'🎓',file:'teachers-room'}];
const START_SPARKS={podslushano:3,chat:2,cafeteria:1};
const DEPTS=[
 {id:'fact',name:'Следопыты',role:'Отдел фактчекинга',ico:'🔍',task:'Вскрывайте конверты и отделяйте доказательства от шума.'},
 {id:'mod',name:'Цифровой щит',role:'Модераторы сети',ico:'🛡️',task:'Тушите искры в онлайн-локациях.'},
 {id:'med',name:'Переговорщики',role:'Служба школьной медиации',ico:'🤝',task:'Тушите искры в офлайн-локациях через разговор.'},
 {id:'press',name:'Пресс-центр',role:'Редакция смыслов',ico:'📰',task:'Помогайте в любой точке и соберите опровержение.'},
 {id:'psy',name:'Психологи',role:'Служба психологической поддержки и защиты',ico:'💙',task:'Поднимайте Доверие, защищайте Учительскую, блокируйте ответный хейт.'}];
const ACTIONS={
 fact:[{id:'open',name:'Проверка источника',cost:1,desc:'Вскрыть 1 конверт с уликой.',kind:'envelope'},
  {id:'express',name:'Экспресс-пруф',cost:1,desc:'Нужна ≥1 истинная улика. Убрать 1 искру в любой локации.',kind:'any',remove:1,needTrue:1},
  {id:'sum',name:'Аналитическая сводка',cost:2,desc:'Нужны ≥2 улики. Убрать по 1 искре: онлайн и офлайн (2 цели).',kind:'pair',needTrue:2}],
 mod:[{id:'rm',name:'Буферный ответ',cost:1,desc:'Убрать 1 искру в онлайн-локации.',kind:'online',remove:1},
  {id:'shield',name:'Щит модерации',cost:1,desc:'Защитить онлайн-локацию от взрыва и молчания до конца раунда.',kind:'online',shield:true},
  {id:'pin',name:'Закреп с фактом',cost:2,desc:'Нужна ≥1 улика. Убрать 2 искры онлайн и поставить щит.',kind:'online',remove:2,shield:true,needTrue:1}],
 med:[{id:'talk',name:'Разговор на месте',cost:1,desc:'Убрать 1 искру в офлайн-локации.',kind:'offline',remove:1},
  {id:'shieldo',name:'Круг доверия',cost:1,desc:'Защитить офлайн-локацию до конца раунда.',kind:'offline',shield:true},
  {id:'biz',name:'Встреча со взрослыми',cost:2,desc:'Нужна ≥1 улика. Убрать 2 искры офлайн и поставить щит.',kind:'offline',remove:2,shield:true,needTrue:1}],
 press:[{id:'help',name:'Оперативный комментарий',cost:1,desc:'Убрать 1 искру в любой локации.',kind:'any',remove:1},
  {id:'draft',name:'Подготовка черновика',cost:1,desc:'Раунды 2–3, нужны ≥2 улики. Заготовка опровержения.',kind:'none',needTrue:2,rounds:[2,3],draft:true},
  {id:'help2',name:'Антикризисный пост',cost:2,desc:'Убрать 2 искры в одной локации.',kind:'any',remove:2}],
 psy:[{id:'trust',name:'Разбор искажения',cost:1,desc:'Назвать приём из вброса и поддержать класс: Доверие +1.',kind:'none',trust:1},
  {id:'protect',name:'Защита Учительской',cost:1,desc:'Щит на Учительскую до конца раунда.',kind:'fixed',target:'teachers',shield:true},
  {id:'emerg',name:'Экстренная поддержка',cost:2,desc:'Один раз за игру: Доверие +2 и убрать 1 искру.',kind:'any',remove:1,trust:2,once:true}]};
const CARDS=[
 {n:1,round:1,title:'Токсичный мем',tag:'эмоции',img:'toxic-meme',text:'Кто-то превратил обрезанное фото Артёма в мем. Над картинкой смеются, а вопрос «что было на самом деле» никто не задаёт.',eff:[{l:'chat',s:2},{l:'cafeteria',s:1}]},
 {n:2,round:1,title:'Анонимный инсайдер',tag:'слух',img:'anonymous-insider',text:'В канале появляется «очевидец»: «Я точно знаю, ответы стоили кучу денег». Подробностей нет, зато звучит уверенно.',eff:[{l:'podslushano',s:1},{l:'locker',s:2}]},
 {n:3,round:2,title:'Подробности из ниоткуда',tag:'домыслы',img:'details',text:'Слух обрастает деталями: называют сумму, «продавца» и даже время сделки. Эти подробности никто не проверял, но звучат правдоподобно.',eff:[{l:'cafeteria',s:2},{l:'gym',s:1}],trust:-1},
 {n:4,round:2,title:'Шёпот в раздевалке',tag:'испорченный телефон',img:'whisper',text:'Перед физкультурой шепчутся, что Артёма «поймали». Пересказ уже ни на что не похож. Его не хотят брать в команду.',eff:[{l:'locker',s:1},{l:'gym',s:2}]},
 {n:5,round:3,title:'Слух дошёл до взрослых',tag:'взрослые',img:'adults',text:'В учительской обсуждают «странную историю». Если взрослые поверят слуху, наказание может прийти раньше проверки.',eff:[{l:'teachers',s:2}]},
 {n:6,round:3,title:'Ответный хейт',tag:'дилемма',img:'hate',dilemma:true,text:'Кто-то находит автора слуха, Дениса, и предлагает слить его компромат и закидать канал жалобами. Станет ли класс мстить?',eff:[]},
 {n:7,round:4,title:'Звонок через 5 минут',tag:'цейтнот',img:'bell',text:'До звонка пять минут, а скоро большая перемена. Все ждут объяснений, и любое слово разлетится мгновенно.',eff:[{l:'teachers',s:1},{l:'podslushano',s:1},{l:'chat',s:1}]},
 {n:8,round:4,title:'Эхо слуха',tag:'иллюзия правды',img:'echo',text:'Повторённая много раз ложь начинает казаться знакомой, а значит, правдивой: «Дыма без огня не бывает».',eff:[],echo:true}];
const ROUNDS=[{n:1,title:'Волна эмоций'},{n:2,title:'Обрастание подробностями'},{n:3,title:'Искушение местью и выход на взрослых'},{n:4,title:'Критический пик: за 5 минут до звонка'}];
const EVID=[
 {n:1,title:'Исходный кадр с камеры',type:'true',tags:['документ','фото'],img:'camera-frame',content:'Полный кадр без обрезки: рядом с Артёмом стоит казначей школьной ярмарки Алина и принимает у него благотворительный взнос. Обрезка убрала её из кадра.'},
 {n:2,title:'Расписка секретаря',type:'true',tags:['документ'],img:'receipt',content:'Секретарь школы подтверждает: в тот день принят взнос на ярмарку, сумма и дата совпадают. На расписке подпись и печать.'},
 {n:3,title:'Протокол олимпиады',type:'true',tags:['регламент'],img:'order',content:'Работы шифровались, проверяющие не знали авторов. Задания хранились в запечатанном пакете до начала, а в аудитории шла видеофиксация.'},
 {n:4,title:'Подтверждение оргкомитета',type:'true',tags:['первоисточник'],img:'chat-screenshot',content:'Оргкомитет по запросу подтверждает: черновик Артёма сохранён, ход решения самостоятельный. Жалоб на нарушения не поступало.'},
 {n:5,title:'Голосовое от друга',type:'noise',tags:['эмоции'],reason:'Эмоциональная оценка',why:'«Он классный, он бы не стал!» — это поддержка, а не доказательство. Скептиков такой аргумент не убедит.',content:'«Да вы что, Артём самый честный! Я за него ручаюсь, он никогда бы так не поступил!»'},
 {n:6,title:'Пересказ «от знакомых»',type:'noise',tags:['слух'],reason:'Слух из третьих рук',why:'Источник сам ничего не видел и повторяет чужие слова. Проверить такую информацию невозможно.',content:'«Мне Кирилл сказал, что ему сестра говорила, будто у неё подруга видела ответы у Артёма».'},
 {n:7,title:'Досье на Дениса',type:'noise',tags:['личность'],reason:'Аргумент к человеку',why:'Плохие поступки автора слуха не опровергают сам слух. Это переход на личности, и он порождает новый конфликт.',content:'Подборка старых колких сообщений Дениса и истории о том, как он проиграл Артёму в конкурсе.'},
 {n:8,title:'Новые кроссовки Артёма',type:'noise',tags:['нерелевантно'],reason:'Нерелевантная информация',why:'Покупка не связана с олимпиадой и не доказывает ни вины, ни невиновности.',content:'«Он вчера пришёл в новых дорогих кроссовках! Откуда у него деньги?»'}];
const STRATS={fact:['Какой первоисточник у этого факта?','Можно ли проверить дату, документ или автора?','Это факт или чьё-то мнение?'],
 mod:['«Друзья, мы проверяем информацию. Пока не распространяем непроверенное. Подробности — после проверки.»','«Просим не публиковать чужие фото без контекста. Вернёмся с фактами.»'],
 med:['«Ты это сам видел или тебе рассказали? Давай посмотрим, что известно точно.»','«Представь, что так говорят о тебе. Как бы ты себя чувствовал?»'],
 press:['Формула: Факт + Документ + Уважительный тон.','Не повторяйте слух в заголовке. Начните с правды.'],
 psy:['Назовите приём: эффект подтверждения, спираль молчания, иллюзия правды.','Поддержите Артёма: «Мы на твоей стороне, пока факты проверяются».']};
const DISC=['Почему в слух было так легко поверить?','Какой ложный конверт казался самым убедительным и почему?','Чего стоил отказ от мести, или как сработал ответный хейт?','Что бы вы сделали, если бы слух касался вас?','Какие шаги из игры можно применить в реальной жизни?'];
const CATALOG=[
 {id:'virus-of-rumor',title:'Часть 1. Вирус слуха',desc:'Класс — Антикризисный штаб школы. Слух про Артёма и олимпиаду: 4 раунда, чтобы проверить факты и остановить травлю.',age:'7–9 класс, 12–15 лет',dur:'35–45 минут',players:'20–30 человек',rounds:4,diff:'Средняя',theme:'Медиаграмотность, профилактика травли, работа с информацией, командное взаимодействие',status:'available',c1:'#0ea5e9',c2:'#ef4444'},
 {id:'digital-trace',title:'Часть 2. Цифровой след',desc:'Что о нас помнит интернет и как управлять своим следом.',age:'8–10 класс',dur:'40 минут',players:'20–30',rounds:4,diff:'Средняя',theme:'Приватность, репутация',status:'soon',c1:'#6366f1',c2:'#22d3ee'},
 {id:'troll',title:'Часть 3. Тролль в чате',desc:'Как реагировать на провокации и не кормить конфликт.',age:'7–9 класс',dur:'40 минут',players:'20–30',rounds:4,diff:'Средняя',theme:'Кибербуллинг, модерация',status:'soon',c1:'#f59e0b',c2:'#ef4444'},
 {id:'fake-break',title:'Часть 4. Фейк на перемене',desc:'Быстрые новости и проверка достоверности за одну перемену.',age:'6–8 класс',dur:'35 минут',players:'20–30',rounds:3,diff:'Лёгкая',theme:'Фактчекинг',status:'soon',c1:'#10b981',c2:'#0ea5e9'},
 {id:'reputation',title:'Часть 5. Репутация в сети',desc:'Командная работа над репутацией школы и учеников.',age:'9–11 класс',dur:'45 минут',players:'20–30',rounds:5,diff:'Высокая',theme:'Репутация, этика',status:'locked',c1:'#a855f7',c2:'#f43f5e'}];
const NAMES=['Алексей','Мария','Иван','София','Артём','Анна','Дмитрий','Полина','Кирилл','Алина','Егор','Ева','Максим','Виктория','Никита','Дарья','Тимофей','Ксения','Матвей','Варвара','Илья','Милана','Роман','Елизавета','Глеб','Арина','Лев','Таисия','Ярослав','Василиса'];

function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function locStatus(s,th){return s>th?'explosion':s===th?'critical':s>=2?'warning':'calm'}
function newSession(o={}){const st=o.startTrust??7,th=o.threshold??3;
 const s={id:'s'+Date.now(),scenarioId:'virus-of-rumor',scenarioTitle:'Вирус слуха',className:o.className||'8 «Б»',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),
 status:'preparation',currentRound:0,currentPhase:'intro',trust:st,sparksRemoved:0,
 locations:LOCS.map(l=>({id:l.id,name:l.name,type:l.type,sparks:START_SPARKS[l.id]||0,status:'calm',exploded:false,shield:false})),
 departments:(o.depts||DEPTS).map(d=>({...d,actionPoints:2,members:[],speakers:{},spoken:[],completedActions:[],notes:'',done:false,usedOnce:{}})),
 evidence:EVID.map(e=>({...e,isOpened:false,verdict:null,isUsedInRefutation:false})),
 dilemma:{id:'response-hate',title:'Ответный хейт',choice:'not-made',consequences:[]},
 appliedCards:[],log:[],history:[],
 refutation:{title:'',text:'',usedEvidence:[],isPublished:false,draft:false},
 result:null,
 settings:{roundDuration:o.round||300,discussionDuration:o.disc||120,speakerDuration:o.spk||25,startTrust:st,explosionThreshold:th,soundEnabled:true,theme:'dark',scale:1,projector:false,randomSpeaker:false}};
 s.locations.forEach(l=>l.status=locStatus(l.sparks,th));return s}
function log(s,t,kind='info'){s.log.unshift({t:new Date().toISOString(),round:s.currentRound,text:t,kind})}
function setTrust(s,d,why){const o=s.trust;s.trust=clamp(s.trust+d,0,10);if(d)log(s,`Доверие ${o}→${s.trust} (${why})`,d<0?'bad':'good');if(s.trust<=0)finish(s)}
function addSparks(s,id,n,why){const l=s.locations.find(x=>x.id===id),th=s.settings.explosionThreshold;if(!l)return;
 if(n>0){l.sparks+=n;log(s,`+${n} искр: ${l.name} (${why})`,'spark')}
 else{const r=Math.min(l.sparks,-n);l.sparks-=r;s.sparksRemoved+=r;if(r)log(s,`−${r} искр: ${l.name} (${why})`,'good')}
 if(l.sparks>th&&!l.exploded&&!l.shield){l.exploded=true;log(s,`ИНФОРМАЦИОННЫЙ ВЗРЫВ: ${l.name}`,'bad');setTrust(s,-2,'взрыв')}
 if(l.sparks<=th)l.exploded=false;l.status=locStatus(l.sparks,th)}
function applyCard(s,c){if(s.appliedCards.includes(c.n))return false;s.appliedCards.push(c.n);log(s,`Карта вброса №${c.n} «${c.title}»`,'card');
 c.eff.forEach(e=>addSparks(s,e.l,e.s,c.title));
 if(c.echo)s.locations.filter(l=>l.sparks>=2).forEach(l=>addSparks(s,l.id,1,'Эхо слуха'));
 if(c.trust)setTrust(s,c.trust,c.title);return true}
function trueFound(s){return s.evidence.filter(e=>e.isOpened&&e.type==='true').length}
function noiseSpotted(s){return s.evidence.filter(e=>e.isOpened&&e.type==='noise').length}
function silencePhase(s){s.locations.forEach(l=>{if(!l.shield&&l.sparks>=2&&l.sparks<=s.settings.explosionThreshold)addSparks(s,l.id,1,'Эффект молчания')});
 s.locations.forEach(l=>{l.shield=false;l.status=locStatus(l.sparks,s.settings.explosionThreshold)})}
function totalSparks(s){return s.locations.reduce((a,l)=>a+l.sparks,0)}
function checkResult(s){const t=trueFound(s);
 if(s.trust<=0)return 'defeat';
 if(!s.refutation.isPublished)return 'defeat';
 if(s.trust>=5&&t>=3&&totalSparks(s)===0)return 'victory';
 return 'partial-victory'}
function publish(s){if(trueFound(s)<3)return false;s.refutation.isPublished=true;const left=totalSparks(s);
 s.locations.forEach(l=>{s.sparksRemoved+=l.sparks;l.sparks=0;l.exploded=false;l.status='calm'});log(s,`Опровержение опубликовано, снято искр: ${left}`,'good');return true}
function finish(s){if(s.status==='finished')return;s.status='finished';s.currentPhase='results';
 const r=checkResult(s);const rec=[];if(s.trust<5)rec.push('Обсудите, какие события сильнее всего снизили Доверие.');
 if(trueFound(s)<4)rec.push('Не все истинные улики найдены: какие источники стоило проверить раньше?');
 if(s.dilemma.choice==='use-hate')rec.push('Класс выбрал ответный хейт. Обсудите, чем месть отличается от защиты.');
 if(s.dilemma.choice==='reject-hate')rec.push('Класс отказался от мести. Чего стоило это решение?');
 rec.push(...DISC.slice(0,3));
 s.result={status:r,finalTrust:s.trust,trueEvidenceFound:trueFound(s),noiseRecognized:noiseSpotted(s),sparksRemoved:s.sparksRemoved,
 summary:{victory:'Штаб остановил слух, сохранил Доверие и доказал правду.',['partial-victory']:'Слух остановлен, но осадок остался.',defeat:'Слух вышел из-под контроля.'}[r],recommendations:rec};log(s,'Игра завершена: '+r,'info')}
function canAct(s,d,a){const dep=s.departments.find(x=>x.id===d.id||x.id===d);const need=(a.needTrue||0);
 if(dep.actionPoints<a.cost)return 'Недостаточно очков действий';
 if(need&&trueFound(s)<need)return `Нужно истинных улик: ${need}`;
 if(a.rounds&&!a.rounds.includes(s.currentRound))return 'Недоступно в этом раунде';
 if(a.once&&dep.usedOnce[a.id])return 'Уже использовано';
 if(s.currentPhase!=='actions')return 'Действия доступны только в фазе «Действия штаба»';
 return null}
function runAction(s,deptId,a,t1,t2){const dep=s.departments.find(x=>x.id===deptId);const err=canAct(s,deptId,a);if(err)return err;
 const loc=id=>s.locations.find(l=>l.id===id);
 const okKind=(id)=>{const l=loc(id);if(!l)return false;return a.kind==='online'?l.type==='online':a.kind==='offline'?l.type==='offline':true};
 if(['online','offline','any'].includes(a.kind)&&!okKind(t1))return 'Выберите подходящую локацию';
 if(a.kind==='pair'){if(!loc(t1)||loc(t1).type!=='online'||!loc(t2)||loc(t2).type!=='offline')return 'Нужна 1 онлайн и 1 офлайн-локация'}
 if(a.kind==='envelope'){const e=s.evidence.find(x=>x.n===+t1);if(!e||e.isOpened)return 'Выберите закрытый конверт';e.isOpened=true;log(s,`Вскрыт конверт №${e.n} «${e.title}»: ${e.type==='true'?'ИСТИННАЯ УЛИКА':'ИНФОРМАЦИОННЫЙ ШУМ'}`,e.type==='true'?'good':'info')}
 dep.actionPoints-=a.cost;if(a.once)dep.usedOnce[a.id]=true;
 const tg=a.kind==='fixed'?a.target:t1;
 if(a.shield&&loc(tg)){loc(tg).shield=true;log(s,`Щит: ${loc(tg).name} (${dep.name})`,'good')}
 if(a.kind==='pair'){addSparks(s,t1,-1,a.name);addSparks(s,t2,-1,a.name)}else if(a.remove&&loc(tg))addSparks(s,tg,-a.remove,a.name);
 if(a.trust)setTrust(s,a.trust,a.name);
 if(a.draft){s.refutation.draft=true}
 dep.completedActions.push({round:s.currentRound,action:a.name,target:tg||null,cost:a.cost});log(s,`${dep.name}: «${a.name}»`,'action');return null}
function refutationText(s,ids){const ev=s.evidence.filter(e=>ids.includes(e.n));
 return `Итоги проверки: Артём не покупал ответы олимпиады.\n\nФАКТ. Школьный Антикризисный штаб проверил информацию о слухе и изучил материалы. ${ev.length?'Что установлено:':'Проверка продолжается.'}\n${ev.map(e=>`— ${e.title}: ${e.content}`).join('\n')}\n\nДОКУМЕНТ. Подтверждающие материалы переданы классному руководителю и оргкомитету олимпиады.\n\nУВАЖИТЕЛЬНЫЙ ТОН. Мы понимаем, что слухи распространяются быстро, и благодарим всех, кто захотел разобраться. Просим не пересылать непроверенные кадры и поддержать одноклассника.`}
function validSpeaker(dep,name,round){if(!name)return null;const prev=Object.entries(dep.speakers).filter(([r])=>+r!==round).map(([,v])=>v);return prev.includes(name)?'Этот участник уже был спикером отдела':null}
function autoDistribute(names,n){const out=Array.from({length:n},()=>[]);names.forEach((x,i)=>out[i%n].push(x));return out}
if(typeof module!=='undefined')module.exports={LOCS,DEPTS,ACTIONS,CARDS,EVID,newSession,addSparks,setTrust,applyCard,silencePhase,publish,finish,checkResult,runAction,trueFound,validSpeaker,autoDistribute,locStatus,refutationText};
