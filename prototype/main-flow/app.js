/* Если что-то упало — показываем текст ошибки вместо белого экрана */
window.addEventListener('error',e=>{const r=document.getElementById('root');if(r&&!r.children.length)r.innerHTML='<div style="padding:24px;font:14px Geist,sans-serif;color:#c34455">Ошибка запуска прототипа: '+String(e.message).replace(/</g,'&lt;')+'</div>'});
if(!window.React||!window.ReactDOM||!window.htm){setTimeout(()=>{const r=document.getElementById('root');if(r)r.innerHTML='<div style="padding:24px;font:14px sans-serif;color:#c34455">Не загрузились библиотеки React/htm — проверьте интернет или откройте офлайн-файл</div>'},0)}
const {useState,useEffect,useRef,useMemo,useContext,createContext}=React;
const html=htm.bind(React.createElement);

/* ---------- icons (Lucide) ---------- */
const I=(d,s=16)=>html`<svg width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d.split('|').map(p=>html`<path d=${p}/>`)}</svg>`;
const ic={
  chev:s=>I('m6 9 6 6 6-6',s), chevL:s=>I('m15 18-6-6 6-6',s), chevR:s=>I('m9 18 6-6-6-6',s), check:s=>I('M20 6 9 17l-5-5',s), x:s=>I('M18 6 6 18|M6 6l12 12',s),
  sliders:s=>I('M10 5H3|M12 19H3|M14 3v4|M16 17v4|M21 12h-9|M21 19h-5|M21 5h-7|M8 10v4|M8 12H3',s),
  reset:s=>I('M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8|M3 3v5h5',s),
  refresh:s=>I('M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8|M21 3v5h-5|M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16|M8 16H3v5',s),
  search:s=>I('m21 21-4.34-4.34|M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16',s),
  menu:s=>I('M4 12h16|M4 6h16|M4 18h16',s), help:s=>I('M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20|M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3|M12 17h.01',s),
  info:s=>I('M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20|M12 16v-4|M12 8h.01',s),
  alert:s=>I('M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20|M12 8v4|M12 16h.01',s),
  warn:s=>I('m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3|M12 9v4|M12 17h.01',s),
  upload:s=>I('M12 13v8|M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242|m8 17 4-4 4 4',s),
  done2:s=>I('M18 6 7 17l-5-5|m22 10-7.5 7.5L13 16',s),
  phone:s=>I('M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z|M12 18h.01',s),
  send:s=>I('M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z|M21.854 2.147l-10.94 10.939',s),
  pen:s=>I('M12 20h9|M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z',s),
  download:s=>I('M12 15V3|M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|m7 10 5 5 5-5',s),
  shield:s=>I('M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z|m9 12 2 2 4-4',s),
  folder:s=>I('M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',s),
  lock:s=>I('M6 11h12v10H6z|M8 11V7a4 4 0 0 1 8 0v4',s),
  clock:s=>I('M12 6v6l4 2|M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',s),
  msgQ:s=>I('M14 4H5a2 2 0 0 0-2 2v14l4-4h12a2 2 0 0 0 2-2v-3|M7 8h5|M7 12h7|M17.5 4.2a2 2 0 1 1 2.6 1.9c-.6.2-1.1.8-1.1 1.4v.3|M19 10.5h.01',s),
  msg:s=>I('M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',s),
  file:s=>I('M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z|M14 2v4a2 2 0 0 0 2 2h4|M16 13H8|M16 17H8',s),
  mail:s=>I('M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z|m22 6-10 7L2 6',s),
  archive:s=>I('M3 4h18v4H3z|M5 8v11c0 1 1 2 2 2h10c1 0 2-1 2-2V8|M10 12h4',s),
  unarchive:s=>I('M3 4h18v4H3z|M5 8v11c0 1 1 2 2 2h10c1 0 2-1 2-2V8|M12 18v-7|M9 14l3-3 3 3',s),
  gauge:s=>I('m12 14 4-4|M3.34 19a10 10 0 1 1 17.32 0',s),
  minus:s=>I('M5 12h14',s),
  key:s=>I('m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4|m21 2-9.6 9.6|M2 15.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0',s),
  edit:s=>I('M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7|M18.4 2.6a1 1 0 0 1 3 3l-9 9a2 2 0 0 1-.85.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.85z',s),
  trash:s=>I('M3 6h18|M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6|M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2',s),
  logout:s=>I('M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4|m16 17 5-5-5-5|M21 12H9',s),
  clip:s=>I('m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48',s),
  plus:s=>I('M5 12h14|M12 5v14',s), arrowR:s=>I('M5 12h14|m12 5 7 7-7 7',s), trash:s=>I('M3 6h18|M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6|M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2',s),
  dots:s=>I('M5 12h.01|M12 12h.01|M19 12h.01',s), gear:s=>I('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1',s),
  badgeCheck:s=>I('M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20|m9 12 2 2 4-4',s),
};

/* ---------- data ---------- */
const GOALS=['Квартира в новостройке','Квартира на вторичном рынке','Дом с участком','Земельный участок','ИЖС / строительство дома','Кладовая','Машиноместо / парковка'];
const PROGRAMS=[{n:'Стандартная ипотека',r:18.6},{n:'Семейная ипотека',r:6},{n:'IT-ипотека',r:6},{n:'Военная ипотека',r:5.5},{n:'Семейная военная ипотека',r:5.5},{n:'Дальневосточная ипотека',r:2},{n:'Господдержка 2% · новые территории',r:2}];
const REGIONS=['г. Москва','Московская область','г. Санкт-Петербург','Ленинградская область','Краснодарский край','Республика Татарстан','Свердловская область'];
const CERTS=['Материнский капитал','Региональный капитал','Военный сертификат','Жилищный сертификат'];
const OBJECTS=['ЖК «Северный парк», корпус 2','ЖК «Речной квартал», корпус 1','ЖК «Сиреневый сад», корпус 4','ЖК «Город на реке», корпус 7'];
const BANKS=[['Абсолют Банк','АБ',0],['Уралсиб','УР',.09],['Совкомбанк','СО',.2],['МКБ','МК',.35],['Банк России','РО',.4],['ДОМ.РФ','ДР',-.1],['Альфа-Банк','АЛ',.5],['ВТБ','ВТ',.3],['Газпромбанк','ГП',.15],['Райффайзен','РФ',.7],['Т-Банк','ТБ',.6],['Сбербанк','СБ',.25],['Банк Санкт-Петербург','БС',.45],['Росбанк','РБ',.55],['Промсвязьбанк','ПС',.38],['Россельхозбанк','РХ',.12],['ОТП Банк','ОТ',.8],['Почта Банк','ПБ',.9],['Ак Барс','АК',.33],['Металлинвестбанк','МИ',.65],['Банк Зенит','БЗ',.72],['Новикомбанк','НК',.5],['Транскапиталбанк','ТК',.85],['Инвестторгбанк','ИТ',.95]];
/* Плюсы банка в карточке предложения (демо): скидки к ставке и удобства сделки. Ставку не меняют — это подсказка брокеру */
const PERKS={'Абсолют Банк':['−1 п.п. для зарплатного проекта банка'],'Уралсиб':['−0,5 п.п. при страховании жизни в банке','Решение за 1 день'],
  'Совкомбанк':['Без подтверждения дохода до 6 млн ₽'],'МКБ':['−0,3 п.п. при подаче онлайн'],'ДОМ.РФ':['Субсидия застройщика без доплат'],
  'Альфа-Банк':['−0,6 п.п. для зарплатных клиентов','Одобрение за 2 часа'],'ВТБ':['−0,5 п.п. для зарплатного проекта','Без справки о доходах для клиентов банка'],
  'Газпромбанк':['Решение за 1 рабочий день'],'Райффайзен':['Досрочное погашение без комиссии'],'Т-Банк':['Сделка онлайн без визита в офис'],
  'Сбербанк':['−0,3 п.п. при электронной регистрации'],'Банк Санкт-Петербург':['Справка о доходах по форме банка'],'Росбанк':['Кредитные каникулы до 6 месяцев'],
  'Промсвязьбанк':['−0,5 п.п. для военных и госслужащих'],'Россельхозбанк':['−0,4 п.п. для зарплатного проекта']};
/* Скидка к ставке для зарплатных клиентов банка, п.п. — применяется, если банк выбран в «Зарплатный банк» */
const SALARY_CUT={'Абсолют Банк':1,'Альфа-Банк':.6,'ВТБ':.5,'Россельхозбанк':.4};
const SEXES=['Мужской','Женский'];
const EMPLOYMENTS=['По найму','ИП','Самозанятый','Собственник бизнеса','Пенсионер'];
const PROOFS=['Госуслуги / СФР','2-НДФЛ','Справка по форме банка','Без подтверждения дохода'];
const FULL_STEPS=[['podbor','Подбор условий'],['personal','Персональные данные'],['income','Семья и доход'],['signing','Подписание и отправка']];
/* Короткий флоу: если в заявке выбран только Сбербанк — анкета из одного шага и отправка без подписания */
const SBER_STEPS=[['podbor','Подбор условий'],['personal','Персональные данные'],['signing','Отправка в банк']];
const isSberOnly=sel=>sel.size===1&&sel.has('Сбербанк');
let STEPS=FULL_STEPS;
const nextOf=k=>{const i=STEPS.findIndex(s=>s[0]===k);return STEPS[i+1]?STEPS[i+1][0]:'status'};
const SCREENS=[['','0.1 Заявления на ипотеку'],['deals','0.2 Легаси · Все сделки'],['deal','0.3 Легаси · Карточка сделки'],['podbor','1.0 Подбор условий'],['personal','1.1 Персональные данные'],['income','1.2 Семья и доход'],['signing','1.3 Подписание и отправка'],['status','1.4 Статус в банках'],['review','1.5 Просмотр отправленной анкеты'],['client','Клиент · загрузка документов']];

const rub=n=>Math.round(n).toLocaleString('ru-RU')+' ₽';
const pct=n=>(Math.round(n*100)/100).toString().replace('.',',')+'%';
const annuity=(S,r,y)=>{const m=r/1200,n=y*12;return m?S*m/(1-Math.pow(1+m,-n)):S/n};
const years=n=>n+' '+(n%10===1&&n%100!==11?'год':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'года':'лет');
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?b:c;
const digits=v=>String(v).replace(/\D/g,'');
/* Маски полей: формат и длина — по подсказке поля. Лишние символы и буквы не вводятся */
const fmt=(d,parts,seps)=>{let o='',i=0;parts.forEach((n,k)=>{const p=d.slice(i,i+n);if(!p)return;o+=(k&&i<d.length?seps[k-1]:'')+p;i+=n});return o};
const MASKS={
  phone:v=>{let d=digits(v);if(!d)return'';if(d[0]==='8')d='7'+d.slice(1);if(d[0]!=='7')d='7'+d;d=d.slice(0,11);const b=d.slice(1);
    let o='+7';if(b.length)o+=' ('+b.slice(0,3);if(b.length>3)o+=') '+b.slice(3,6);if(b.length>6)o+='-'+b.slice(6,8);if(b.length>8)o+='-'+b.slice(8,10);return o},
  date:v=>fmt(digits(v).slice(0,8),[2,2,4],['.','.']),
  snils:v=>fmt(digits(v).slice(0,11),[3,3,3,2],['-','-',' ']),
  pass:v=>fmt(digits(v).slice(0,10),[4,6],[' ']),
  passSer:v=>fmt(digits(v).slice(0,4),[2,2],[' ']), passNo:v=>digits(v).slice(0,6),
  code:v=>fmt(digits(v).slice(0,6),[3,3],['-']),
  inn10:v=>digits(v).slice(0,10), inn12:v=>digits(v).slice(0,12),
  year:v=>digits(v).slice(0,4),
  months:v=>digits(v).slice(0,2).replace(/^0(\d)/,'$1'),
  years:v=>digits(v).slice(0,2).replace(/^0(\d)/,'$1'),
  money:v=>digits(v).slice(0,10),
  name:v=>v.replace(/[^A-Za-zА-Яа-яЁё\s-]/g,'').replace(/\s{2,}/g,' ').slice(0,100),
  email:v=>v.replace(/\s/g,'').slice(0,80),
  text:v=>v.slice(0,200),
};
const MASK_LEN={phone:18,date:10,snils:14,pass:11,code:7,inn10:10,inn12:12,years:2,year:4,months:2,email:80,name:100,text:200};
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/* ---------- store ---------- */
const Ctx=createContext(null);
const useApp=()=>useContext(Ctx);
const DEFAULT_FILTERS={goal:GOALS[0],program:PROGRAMS[0].n,kids:2,kidsDisabled:false,region:REGIONS[0],price:10000000,down:4000000,term:25,certOn:false,certType:CERTS[0],certAmount:690267,subsidyOn:false,domrf:null,
  /* клиент и платёжеспособность */ birth:'',sex:'Мужской',emp:'По найму',proof:'Госуслуги / СФР',salaryBank:'Не выбран',income:0,oblig:0};
/* демо-паспорт созаёмщика — его подставляет распознавание в анкете созаёмщика */
const CO_PASSPORT={fio:'Иванова Мария Петровна',birthPlace:'г. Тверь',birthDate:'02.09.1988',citizenship:'Российская Федерация',passNum:'6917 305114',passDate:'15.10.2018',passCode:'690-014',passWho:'УМВД России по Тверской области',regAddr:'г. Тверь, ул. Озёрная, д. 18, кв. 42'};
const PASSPORT_DATA={fio:'Иванов Иван Иванович',birthPlace:'г. Тверь',birthDate:'17.04.1986',citizenship:'Российская Федерация',passNum:'6915 482731',passDate:'23.07.2015',passCode:'690-014',passWho:'УМВД России по Тверской области',regAddr:'г. Тверь, ул. Озёрная, д. 18, кв. 42'};
const DEFAULT_ANKETA={recognized:false,fio:'',birthPlace:'',birthDate:'',citizenship:'Российская Федерация',passNum:'',passDate:'',passCode:'',passWho:'',regAddr:'',phone:'',changedName:'Не менялось',gender:'Мужской',inn:'',snils:'',email:'',factDiff:false,factAddr:'',prevPassport:false,
  marital:'Выберите из списка',spouseExcluded:'Нет',kids:'Нет',spouseCo:false,useIncome:false,
  empType:'Выберите из списка',contract:'Выберите из списка',proof:'Выберите из списка',income:'',salaryBank:'Не выбран',extraIncome:'Нет',org:'',orgInn:'',position:'',workPhone:'',startDate:'',jobs:[],
  edus:[{level:'Выберите',year:'',place:'',spec:''}],eduLevel:'Выберите из списка',expYears:'',jobs3:'',exp5:'Выберите из списка'};
const go=h=>{location.hash=h?('#'+h):'';window.scrollTo(0,0)};
function useRoute(){const [r,setR]=useState((location.hash||'').slice(1));useEffect(()=>{const f=()=>setR((location.hash||'').slice(1));addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return SCREENS.some(s=>s[0]===r)?r:''}

/* ---------- atoms ---------- */
function useOutside(ref,cb,active){
  useEffect(()=>{if(!active)return;
    const h=e=>{if(ref.current&&!ref.current.contains(e.target))cb()};
    const k=e=>{if(e.key==='Escape')cb()};
    document.addEventListener('mousedown',h);document.addEventListener('keydown',k);
    return()=>{document.removeEventListener('mousedown',h);document.removeEventListener('keydown',k)}},[active]);
}
function FieldError({text}){return typeof text==='string'&&text?html`<p class="err-text" role="alert">${ic.alert(14)}<span>${text}</span></p>`:null}
/* Плейсхолдер по маске, если поле его не задало — чтобы при фокусе был виден формат */
const MASK_PH={phone:'+7 (000) 000-00-00',date:'дд.мм.гггг',snils:'000-000-000 00',pass:'0000 000000',passSer:'00 00',passNo:'000000',code:'000-000',inn10:'0000000000',inn12:'000000000000',year:'гггг',email:'name@example.com'};
const MASK_IM={phone:'tel',date:'numeric',snils:'numeric',pass:'numeric',code:'numeric',inn10:'numeric',inn12:'numeric',year:'numeric',years:'numeric',months:'numeric',money:'numeric',email:'email'};
function Field({id,label,value,onChange,placeholder,helper,error,disabled,suffix,inputMode,mask,sm}){
  const m=mask&&MASKS[mask];
  return html`<div><label class=${'field'+(sm?' sm':'')+(error?' err':'')+(disabled?' dis':'')} for=${id}><span class="lab">${label}</span>
    <input id=${id} value=${value} placeholder=${placeholder||(mask&&MASK_PH[mask])||''} disabled=${disabled} inputmode=${inputMode||(mask&&MASK_IM[mask])||'text'} maxlength=${mask?MASK_LEN[mask]:null} onInput=${e=>{const x=m?m(e.target.value):e.target.value;if(m)e.target.value=x;onChange&&onChange(x)}}/>
    ${suffix&&html`<span class="suffix">${suffix}</span>`}</label>
    ${error&&typeof error==='string'?html`<${FieldError} text=${error}/>`:helper&&html`<p class="helper">${helper}</p>`}</div>`;
}
function MoneyField({id,label,value,onChange,suffix='₽',error}){
  return html`<${Field} id=${id} label=${label} value=${Math.round(value).toLocaleString('ru-RU')} suffix=${suffix} error=${error} inputMode="numeric" onChange=${v=>onChange(+digits(v)||0)}/>`;
}
/* Поле со слайдером по нижней границе: ввод цифрами или перетаскиванием. Значение применяется через полсекунды после остановки, на blur и Enter */
/* Быстрый выбор первого взноса и срока */
const DOWN_PICKS=[20,30,40,50];
const TERM_PICKS=[10,15,20,30];
const pctStr=p=>(Math.round(p*10)/10).toLocaleString('ru-RU')+'%';
function RangeField({id,label,value,onCommit,min,max,step=1,unit='money',suffix='₽',aside,map,error,below}){
  const [d,setD]=useState(value); useEffect(()=>setD(value),[value]);
  useEffect(()=>{if(d===value)return;const t=setTimeout(()=>onCommit(d),450);return()=>clearTimeout(t)},[d]);
  const rv=map?map.to(d):d, p=Math.max(0,Math.min(100,(rv-min)/(max-min)*100));
  const shown=unit==='money'?Math.round(d).toLocaleString('ru-RU'):String(d);
  return html`<div><label class=${'field sm rf'+(error?' err':'')} for=${id}><span class="lab">${label}</span>
    <input id=${id} value=${shown} inputmode="numeric" onInput=${e=>setD(+digits(e.target.value)||0)} onBlur=${()=>{if(d!==value)onCommit(d)}} onKeyDown=${e=>{if(e.key==='Enter')e.target.blur()}}/>
    <span class="suffix">${typeof suffix==='function'?suffix(d):suffix}${aside!=null&&html`<b class="rf-aside">${typeof aside==='function'?aside(d):aside}</b>`}</span>
    <input class="rf-range" type="range" tabindex="-1" aria-label=${label} min=${min} max=${max} step=${step} value=${Math.max(min,Math.min(max,rv))} style=${{'--p':p+'%'}} onInput=${e=>setD(map?map.from(+e.target.value):+e.target.value)}/></label>
    ${below&&below(d,v=>{setD(v);onCommit(v)})}<${FieldError} text=${error}/></div>`;
}
function Menu({items,value,onPick}){
  return html`<div class="menu" role="listbox">${items.map(it=>html`<button role="option" aria-selected=${it===value} class=${'mi'+(it===value?' sel':'')} onClick=${()=>onPick(it)}><span>${it}</span>${it===value&&ic.check(16)}</button>`)}</div>`;
}
/* Почты получателей анкеты в банке (демо). Реальный список зависит от настроек пользователя и подразделения банка */
const TR={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ы:'y',э:'e',ю:'yu',я:'ya'};
const bankSlug=n=>n.toLowerCase().replace(/банк/g,'').split('').map(c=>TR[c]??c).join('').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'bank';
const mailsOf=n=>[['mortgage','Ипотечный отдел'],['partners','Партнёрский канал'],['regional','Региональный менеджер']].map(([u,d])=>({value:`${u}@${bankSlug(n)}.example.com`,label:`${u}@${bankSlug(n)}.example.com`,desc:d}));
/* Поле с множественным выбором: одно поле, список с галочками, выбор не закрывает список */
function MultiSelectField({label,options,value,onChange,error,helper,placeholder='Выберите',note}){
  const [open,setOpen]=useState(false); const ref=useRef(); useOutside(ref,()=>setOpen(false),open);
  const toggle=v=>onChange(value.includes(v)?value.filter(x=>x!==v):[...value,v]);
  const shown=value.length?value[0]+(value.length>1?' ':''):placeholder;
  return html`<div class="anchor" ref=${ref}>
    <button class=${'field select ms'+(error?' err':'')} onClick=${()=>setOpen(!open)} aria-expanded=${open} aria-haspopup="listbox"><span class="lab">${label}</span>
      <span class=${'val'+(value.length?'':' ph')}>${shown}${value.length>1&&html`<b class="ms-more">+${value.length-1}</b>`}</span>${ic.chev(18)}</button>
    ${error?html`<${FieldError} text=${error}/>`:helper&&html`<p class="helper">${helper}</p>`}
    ${open&&html`<div class="pop ms-pop" style=${{width:'100%',minWidth:'0'}}><div class="menu" role="listbox" aria-multiselectable="true">${options.map(o=>{const on=value.includes(o.value);
        return html`<button role="option" aria-selected=${on} class=${'mi ms-i'+(on?' sel':'')} onClick=${()=>toggle(o.value)}><span class=${'cb'+(on?' on':'')}>${on&&ic.check(14)}</span><span class="ms-t"><span>${o.label}</span>${o.desc&&html`<small>${o.desc}</small>`}</span></button>`})}</div>
      ${note&&html`<p class="ms-note">${ic.info(14)}<span>${note}</span></p>`}</div>`}
  </div>`;
}
function SelectField({label,value,items,onPick,error,helper,sm}){
  const [open,setOpen]=useState(false); const ref=useRef();
  useOutside(ref,()=>setOpen(false),open);
  return html`<div class="anchor" ref=${ref}>
    <button class=${'field select'+(sm?' sm':'')+(error?' err':'')} onClick=${()=>setOpen(!open)} aria-expanded=${open}><span class="lab">${label}</span><span class=${'val'+(String(value).startsWith('Выберите')?' ph':'')}>${value}</span>${ic.chev(18)}</button>
    ${error?html`<${FieldError} text=${error}/>`:helper&&html`<p class="helper">${helper}</p>`}
    ${open&&html`<div class="pop" style=${{width:'100%',minWidth:'0'}}><${Menu} items=${items} value=${value} onPick=${v=>{onPick(v);setOpen(false)}}/></div>`}
  </div>`;
}
function Switch({checked,onChange,label,disabled,helper}){
  const sw=html`<button class=${'switch'+(checked?' on':'')+(disabled?' dis':'')} role="switch" aria-checked=${checked} disabled=${disabled} onClick=${()=>!disabled&&onChange(!checked)}><span class="t"></span><span>${label}</span></button>`;
  return helper?html`<div class="sw-wrap">${sw}<p class="helper">${helper}</p></div>`:sw;
}
/* Время отправки в банк: «сегодня, 10:50» или «08.11, 10:50» */
const nowAt=()=>new Date().toISOString();
const fmtAt=at=>{if(!at)return 'сегодня, 10:50';const d=new Date(at),t=d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
  return (d.toDateString()===new Date().toDateString()?'сегодня':d.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'}))+', '+t};
/* Справочник организаций (демо): по названию подставляем ИНН и наоборот */
const ORG_DB=[['ООО «СделкаРФ»','7714852963'],['ООО «Северсталь-Инфо»','7701234567']];
const orgKey=s=>String(s).toLowerCase().replace(/ооо|ао|пао|[«»"'\s.-]/g,'');
const orgByName=s=>{const k=orgKey(s);return k.length>=4?ORG_DB.find(([n])=>orgKey(n).startsWith(k)||k.startsWith(orgKey(n))):null};
const orgByInn=s=>ORG_DB.find(([,i])=>i===digits(s));
function Checkbox({checked,onChange,label,showLabel}){
  const box=html`<span class=${'cb'+(checked?' on':'')}>${checked&&ic.check(14)}</span>`;
  return showLabel?html`<button class="cb-row" role="checkbox" aria-checked=${checked} onClick=${()=>onChange(!checked)}>${box}<span>${label}</span></button>`
    :html`<button class=${'cb'+(checked?' on':'')} role="checkbox" aria-checked=${checked} aria-label=${label} onClick=${()=>onChange(!checked)}>${checked&&ic.check(14)}</button>`;
}
function Badge({tone='neutral',children}){return html`<span class=${'badge '+tone}><span class="dot"></span>${children}</span>`}
function Alert({type='info',title,children}){return html`<div class=${'alert'+(type==='warning'?' warning':'')} role=${type==='warning'?'alert':'note'}>${type==='warning'?ic.warn(20):ic.info(20)}<div><b>${title}</b>${children&&html`<span>${children}</span>`}</div></div>`}
function Chip({label,value,active=true,open,onClick}){
  return html`<button class=${'chip'+(active?' active':'')+(open?' open':'')} onClick=${onClick} aria-expanded=${!!open}><span class="l">${label}</span><span class="v">${value}</span>${ic.chev(14)}</button>`;
}
function Anchor({id,open,setOpen,trigger,children,right}){
  const ref=useRef(); useOutside(ref,()=>setOpen(null),open===id);
  return html`<div class=${'anchor'+(right?' pop-right':'')} ref=${ref}>${trigger(open===id,()=>setOpen(open===id?null:id))}${open===id&&children}</div>`;
}
function UploadZone({id,title,limits='PDF, JPEG, PNG до 10 МБ',onFiles,error,multiple}){
  const ref=useRef();
  return html`<div><button class=${'upz'+(error?' err':'')} onClick=${()=>ref.current.click()}
      onDragOver=${e=>e.preventDefault()} onDrop=${e=>{e.preventDefault();onFiles([...e.dataTransfer.files])}}>
    <span class="icon-tile">${ic.upload(20)}</span><span class="tx"><b>${title}</b><small>${limits}</small></span><span class="act">Выбрать файл</span></button>
    <input ref=${ref} id=${id} class="sr" type="file" multiple=${multiple} accept=".pdf,.jpg,.jpeg,.png" onChange=${e=>{onFiles([...e.target.files]);e.target.value=''}}/>
    <${FieldError} text=${error}/></div>`;
}
const fileObj=f=>({name:f.name,size:(f.size/1048576).toFixed(1).replace('.',',')+' МБ'});
function FileItem({f,onRemove,owner}){
  const ext=(f.name.split('.').pop()||'').toUpperCase().slice(0,4);
  return html`<div class="file"><span class="fmt">${ext}</span><span class="tx"><b title=${f.name}>${f.name}</b><small>${owner||f.size+' · загружен'}</small></span>
    <span class="ok">${ic.badgeCheck(18)}</span>${onRemove&&html`<button onClick=${onRemove} aria-label=${'Удалить '+f.name}>${ic.x(16)}</button>`}</div>`;
}

/* ---------- layout ---------- */
function AppHeader({title='Ипотека',action}){
  const [open,setOpen]=useState(false); const ref=useRef(); const route=useRoute(); const {devJump}=useApp();
  useOutside(ref,()=>setOpen(false),open);
  return html`<header class="header"><div class="wrap">
    <button class="icon-btn" aria-label="Все сделки" onClick=${()=>go('')}>${ic.menu(22)}</button>
    <a class="logo" href="#" onClick=${e=>{e.preventDefault();go('')}} style=${{textDecoration:'none'}}>сделка.рф</a><span class="vdiv"></span><span class="section-name">${title}</span>
    ${action&&html`<span class="hdr-act">${action}</span>`}<div class="org"><span class="org-name"><b>ООО «Сделка.РФ» ▾</b>Дмитрий Сорокин</span>
      <div class="anchor pop-right" ref=${ref}><button class="icon-btn" aria-label="Экраны прототипа" aria-expanded=${open} onClick=${()=>setOpen(!open)}>${ic.help(20)}</button>
        ${open&&html`<div class="pop screens" style=${{minWidth:'280px'}}><small>Экраны прототипа</small>${SCREENS.map(([h,n])=>html`<a href=${'#'+h} class=${route===h?'on':''} onClick=${e=>{e.preventDefault();setOpen(false);devJump(h)}}>${n}</a>`)}<small>Для просмотра: предыдущие шаги заполнятся демо-данными</small></div>`}</div>
      <span class="avatar">ДС</span></div>
  </div></header>`;
}
function LineTabs({active=0}){
  const {say}=useApp();
  return html`<nav class="linetabs" aria-label="Разделы">${['Ипотечные заявки','Моя статистика'].map((t,i)=>html`<button class=${i===active?'on':''} onClick=${()=>i===0?go(''):say('Моя статистика — следующий этап прототипа')}>${t}</button>`)}</nav>`;
}
/* Футер: без скролла стоит в 24px от низа; пока под ним есть контент — прибит к краю, без нижних скруглений, с тенью */
function useStuck(){
  const [s,setS]=React.useState(false);
  React.useEffect(()=>{const upd=()=>{const el=document.scrollingElement||document.documentElement;setS(el.scrollHeight-el.clientHeight-el.scrollTop>12)};
    upd();addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);const ro=new ResizeObserver(upd);ro.observe(document.body);
    return()=>{removeEventListener('scroll',upd);removeEventListener('resize',upd);ro.disconnect()}},[]);
  return s;
}
function BottomBar({left,secondary,primary,onSecondary,onPrimary,alert,narrow}){
  const stuck=useStuck();
  return html`<div class=${'bottom'+(stuck?' stuck':'')}><div class="wrap" style=${narrow?{maxWidth:'824px'}:null}>${alert}
    <div class="bar"><div class="left">${left}</div>
      <div class="btns">${secondary&&html`<button class="btn outline" onClick=${onSecondary}>${secondary}</button>`}<button class="btn primary" onClick=${onPrimary}>${primary}</button></div></div></div></div>`;
}
function Toast(){const {toast}=useApp();return toast?html`<div class="toast" role="status">${toast}</div>`:null}

/* Параметры кредита: свёрнуто — банки и сумма; развёрнуто — условия каждого банка и срок, который можно поменять */
/* Срок в конкретном банке — меняется прямо в карточке банка на экране статусов */
function BankTerm({name,approved}){
  const {calc,f,termBy,setTermBy,say}=useApp(); const t=calc.termOf(name); const changed=termBy[name]&&termBy[name]!==f.term;
  const set=v=>{v=Math.max(1,Math.min(30,v));setTermBy(o=>({...o,[name]:v}));say(`Срок в ${name} — ${years(v)}. Отправим банку уточнение`)};
  return html`<div class="term-edit">
    <div class="tx"><b>Срок кредита в этом банке</b><small>${changed?'Изменён · в подборе было '+years(f.term):approved?'После одобрения банк пересчитает платёж':'Можно поменять до решения банка'}</small></div>
    <div class="row" style=${{gap:'12px',flexWrap:'nowrap'}}>
      ${changed&&html`<button class="link s" style=${{margin:0}} onClick=${()=>{setTermBy(x=>{const n={...x};delete n[name];return n});say('Срок в '+name+' — как в подборе')}}>Вернуть</button>`}
      <div class="mini-stp"><button aria-label="Уменьшить срок" disabled=${t<=1} onClick=${()=>set(t-1)}>${ic.minus(16)}</button><b class="num">${t}</b>
        <button aria-label="Увеличить срок" disabled=${t>=30} onClick=${()=>set(t+1)}>${ic.plus(16)}</button></div><span class="desc" style=${{fontSize:'13px'}}>${plural(t,'год','года','лет')}</span></div>
  </div>`;
}
/* Общая строка карточек «Параметры кредита» и «Выбранные банки»: банки слева, программа и сумма кредита справа */
function CreditSummary({list}){
  const {calc,f}=useApp(); const shown=list.slice(0,3), extra=Math.max(0,list.length-3);
  return html`<div class="cs-row">
    ${list.length?html`<div class="avatars">${shown.map(b=>html`<span class="avatar" title=${b.name}>${b.ini}</span>`)}${extra>0&&html`<span class="avatar">+${extra}</span>`}</div>`:html`<span class="cs-none">Банки не выбраны</span>`}
    <div class="cs-sum"><span>${f.program}</span><b class="num">${rub(calc.loan)}</b></div></div>`;
}
function CreditParams({banks,backLabel='Изменить параметры подбора'}){
  const {selected,calc,f,termBy,setTermBy,say}=useApp();
  const names=banks||[...selected]; const list=(names.length?names:['Абсолют Банк','Уралсиб']).map(n=>calc.offers.find(o=>o.name===n)).filter(Boolean);
  const [open,setOpen]=useState(false);
  return html`<section class="side-card cp">
    <button class="cp-h" onClick=${()=>setOpen(!open)} aria-expanded=${open}><h4>Параметры кредита</h4><span class=${'cp-chev'+(open?' up':'')}>${ic.chev(20)}</span></button>
    <${CreditSummary} list=${list}/>
    <div class="picked">${list.map(o=>html`<${PkRow} key=${o.name} o=${o}/>`)}</div>
    ${open&&html`<dl class="cp-rows cp-params num">
        <dt>Цель</dt><dd>${f.goal}</dd>
        <dt>Программа</dt><dd>${f.program}</dd>
        ${f.program.includes('Семейная')&&html`<dt>Дети</dt><dd>${f.kids>=5?'5+':f.kids}</dd>`}
        <dt>Регион</dt><dd>${f.region}</dd>
        <dt>Стоимость</dt><dd>${rub(f.price)}</dd>
        <dt>Первый взнос</dt><dd>${rub(f.down)} · ${Math.round(f.down/f.price*100)}%</dd>
        ${f.certOn&&html`<dt>Сертификат</dt><dd>${rub(f.certAmount)}</dd>`}
        <dt>Срок</dt><dd>${years(f.term)}</dd></dl>
      <a class="link cp-back" href="#podbor" onClick=${e=>{e.preventDefault();go('podbor')}}>${backLabel} ${ic.chevR(16)}</a>`}
  </section>`;
}
/* Боковая карточка на шаге подбора: что выбрано и на какую сумму */
/* Выбранный банк: раскрывается, внутри — свой срок и первый взнос для этого банка. Отправленный банк не редактируется */
/* Выбранный банк в боковой колонке: только банк и его условия. Отправленный — открывает статус по этому банку,
   неотправленный помечен «Заполняем»: по нему сейчас идёт анкета */
function PkRow({o,onRemove}){
  const {calc,sent,setStatusBank,sentSnap}=useApp();
  const sx=sent.find(q=>q.name===o.name); const pay=calc.payOf(o);
  /* у отправленного банка — условия, с которыми ушла заявка */
  const sc=sx&&sentSnap[o.name]&&sentSnap[o.name].calc[o.name];
  const cond=sc?pct(sc.rate)+' · '+rub(sc.pay)+' в месяц':pct(o.rate)+' · '+rub(pay)+' в месяц';
  if(sx)return html`<div class="pk-wrap sent"><button class="pk pk-sent" onClick=${()=>{setStatusBank(o.name);go('status')}} title="Открыть заявку в этом банке">
      <span class="avatar">${o.ini}</span><span class="tx"><b>${o.name}</b><small class="num">${cond}</small></span>
      <span class=${'pk-tag '+(sx.status==='approved'?'ok':'sent')}>${sx.status==='approved'?'Одобрено':'В банке'}</span><span class="pk-go">${ic.chevR(16)}</span></button></div>`;
  return html`<div class="pk-wrap"><div class="pk">
      <span class="avatar">${o.ini}</span><span class="tx"><b>${o.name}</b><small class="num">${cond}</small></span>
      <span class="pk-tag fill">Заполняем</span>
      ${onRemove&&html`<button class="part-x" aria-label=${'Убрать '+o.name} onClick=${()=>onRemove(o.name)}>${ic.x(16)}</button>`}</div></div>`;
}
function PickedBanks({onRemove}){
  const {selected,calc,f,sent}=useApp(); const list=calc.offers.filter(o=>selected.has(o.name));
  return html`<section class="side-card cp"><div class="cp-h"><h4>Выбранные банки</h4><span class=${'badge num'+(list.length?' accent':'')}>${list.length}</span></div>
    <${CreditSummary} list=${list}/>
    ${isSberOnly(selected)&&html`<div class="sber-note">${ic.info(14)}<span>Короткая анкета: 3 шага и отправка без подписания</span></div>`}
    ${list.length?html`<div class="picked">${list.map(o=>html`<${PkRow} key=${o.name} o=${o} onRemove=${onRemove}/>`)}</div>`
      :html`<p class="desc cs-empty">Отметьте банки в списке — они появятся здесь</p>`}
  </section>`;
}
/* Прескоринг в боковой колонке: до проверки — короткое объяснение и кнопка, после — рейтинг и вход в отчёт */
/* Боковая карточка «Участники заявки»: данные физлиц из карточки сделки, переключение между ними и прескоринг.
   Данные для прескоринга уже есть, поэтому это не отдельный блок прескоринга, а блок участников с рейтингом */
/* Добавить созаёмщика: поиск по базе физлиц платформы (по ФИО) или новый участник — его анкету заполняем здесь */
function AddCoModal({onClose,onPicked}){
  const {parts,addPart}=useApp(); const [q,setQ]=useState(''); const ref=useRef();
  useEffect(()=>{ref.current&&ref.current.focus()},[]);
  const inApp=new Set(parts.map(p=>p.id)); const base=LEGACY_PEOPLE.filter(p=>!inApp.has(p.id)&&!(inApp.has('main')&&false));
  const qq=q.trim().toLowerCase(); const list=qq.length<2?[]:base.filter(p=>p.fio.toLowerCase().split(' ').some(w=>w.startsWith(qq))||p.fio.toLowerCase().includes(qq)).slice(0,6);
  const pick=p=>onPicked(addPart(p));
  return html`<${ModalShell} title="Добавить созаёмщика" onClose=${onClose}>
    <div class="stack" style=${{gap:'12px'}}>
      <div class="ac-wrap"><label class=${'field ac-search'+(qq.length>=2?' open':'')}>${ic.search(18)}<input ref=${ref} value=${q} onInput=${e=>setQ(e.target.value)} placeholder="Фамилия, имя или отчество" aria-label="Поиск по базе физлиц"/></label>
      ${qq.length>=2&&html`<div class="ac-drop" role="listbox">${list.map(p=>html`<button role="option" class="ac-row" onClick=${()=>pick(p)}><span class="avatar">${initials(p.fio)}</span>
          <span class="ac-t"><b>${p.fio}</b><small>${[p.birthDate&&'род. '+p.birthDate,p.passNum&&'паспорт '+p.passNum].filter(Boolean).join(' · ')}</small></span>
          ${p.score&&html`<span class=${'ac-sc sc-'+scoreLvl(p.score)[1]}>${p.score}</span>`}</button>`)}
        ${!list.length&&html`<p class="desc ac-empty">В базе никого не нашли по запросу «${q.trim()}»</p>`}</div>`}</div>
      <button class="ps-add-btn" onClick=${()=>onPicked(addPart(null,q))}>${ic.plus(16)}<b>Добавить нового участника</b></button>
    </div><//>`;
}
/* блок «Участники заявки» пока убран из заявки (m19) — компонент оставлен, чтобы вернуть одной строкой */
function PartiesCard({step,readOnly}){
  const {parts,partOf,prescore,setPsOpen,who,switchTo,removePart,say}=useApp(); const [addOpen,setAddOpen]=useState(false); const [more,setMore]=useState(false);
  const inAnketa=['personal','family','income'].includes(step);
  const [sel0,setSel0]=useState('main'); const sel=inAnketa?who:sel0; const setSel=inAnketa?(x=>x!==who&&switchTo(x,step)):setSel0;
  const id=parts.some(p=>p.id===sel)?sel:'main';
  const p=partOf(id), card=p.a.cardId&&personOf(p.a.cardId), r=pplOf(prescore).find(x=>x.pid===id), lv=r&&scoreLvl(r.score);
  const checked=pplOf(prescore).length, noInc=id!=='main'&&!p.a.useIncome;
  const rows=[['Дата рождения',p.a.birthDate],['Паспорт',p.a.passNum],['Телефон',p.a.phone],['Почта',p.a.email]].filter(x=>x[1]);
  return html`<section class="side-card pc">
    <div class="pc-h"><h4>Участники заявки</h4><span class="pc-n">${parts.length}</span></div>
    ${parts.length>1&&html`<div class="pc-tabs" role="tablist" aria-label="Участники">${parts.map(x=>{const q=partOf(x.id),s=pplOf(prescore).find(y=>y.pid===x.id);
      return html`<button role="tab" aria-selected=${x.id===id} class=${x.id===id?'on':''} onClick=${()=>setSel(x.id)} title=${q.name||q.role}>
        <span class="pc-ava">${initials(q.name||q.role)}</span><span class="pc-tl"><b>${q.name?(([l,n])=>l+(n?' '+n[0]+'.':''))(q.name.split(' ')):'Новый участник'}</b><small>${x.id==='main'?'Заёмщик':'Созаёмщик'}</small></span>
        ${s&&html`<i class=${'pc-dot sc-bg-'+scoreLvl(s.score)[1]} aria-label=${'Рейтинг '+s.score}></i>`}</button>`})}</div>`}
    <div class="pc-body" role="tabpanel">
      <div class="pc-name"><b>${p.name||'Новый участник'}</b><span class="pc-tags"><span class="pc-role">${p.role}</span>${noInc&&html`<span class="noinc">Доход не учитывается</span>`}</span></div>
      ${rows.length?html`<button class="pc-more" aria-expanded=${more} onClick=${()=>setMore(!more)}>${more?'Скрыть данные':'Данные участника'}<span class=${'cp-chev'+(more?' up':'')}>${ic.chev(16)}</span></button>
      ${more&&html`<dl class="pc-dl">${rows.map(([k,v])=>html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}
        ${card&&html`<div><dt>ЭП</dt><dd>${card.ep?html`<span class="pc-ep">${ic.key(12)} до ${card.ep.replace(/^до /,'').replace(/ \(.*/,'')}</span>`:'Нет'}</dd></div>`}</dl>`}`
        :html`<p class="desc" style=${{margin:0}}>Данные появятся после заполнения анкеты</p>`}
      <div class="pc-score">${r?html`<div class="pc-sc-row"><span class="pc-cap">Кредитный рейтинг<small>на ${prescore.date}</small></span><b class=${'num sc-'+lv[1]}>${r.score}</b><span class=${'lvl xs '+lv[1]}>${lv[0]}</span></div>
          <div class="ps-scale"><i style=${{left:(r.score/999*100)+'%'}}></i></div>`
        :html`<div class="pc-sc-row"><span class="pc-cap">Кредитный рейтинг</span><span class="pc-none">нет данных</span></div>`}</div>
    </div>
    ${checked>0&&html`<button class="btn outline s" onClick=${()=>setPsOpen(true)}>${ic.gauge(16)} Отчёт по рейтингу</button>`}
    ${!readOnly&&parts.length<4&&html`<button class="ps-add-btn pc-add" onClick=${()=>setAddOpen(true)}>${ic.plus(16)}<b>Добавить созаёмщика</b><span>можно ещё ${4-parts.length}</span></button>`}
    ${!readOnly&&id!=='main'&&html`<button class="link pc-rm" onClick=${()=>{removePart(id);say((p.name||'Участник')+' убран из заявки')}}>Убрать из заявки</button>`}
    ${addOpen&&html`<${AddCoModal} onClose=${()=>setAddOpen(false)} onPicked=${nid=>{setAddOpen(false);inAnketa?switchTo(nid,step):setSel0(nid)}}/>`}
  </section>`;
}
function PrescoreCard(){
  const {prescore:r,setPsOpen,parts,partOf}=useApp(); const noInc=pid=>pid!=='main'&&parts.some(x=>x.id===pid)&&!partOf(pid).a.useIncome;
  if(!r)return html`<section class="side-card ps-side"><div class="ps-side-h"><span class="icon-tile">${ic.gauge(20)}</span>
      <div><h4>Прескоринг клиента</h4><p class="desc">Получить рейтинг и портрет заемщика за несколько секунд</p></div></div>
    <button class="btn outline s" onClick=${()=>setPsOpen(true)}>Проверить клиента</button></section>`;
  /* по каждому проверенному участнику: ФИО, балл в цвете своей зоны шкалы, шкала и подпись */
  return html`<section class="side-card ps-side"><div class="row" style=${{justifyContent:'space-between'}}><h4>Прескоринг</h4><span class="ps-side-date">${r.date}</span></div>
    ${r.people.map(p=>{const lv=scoreLvl(p.score);return html`<div class="ps-side-p" key=${p.pid}>
      <div class="ps-side-name"><b title=${p.name}>${p.name}</b>${r.people.length>1&&html`<small>${p.role}${noInc(p.pid)?html` · <span class="noinc">Доход не учитывается</span>`:''}</small>`}</div>
      <div class="ps-side-score"><b class=${'num sc-'+lv[1]}>${p.score}</b><span>из 999</span><span class=${'lvl xs '+lv[1]}>${lv[0]}</span></div>
      <div class="ps-scale"><i style=${{left:(p.score/999*100)+'%'}}></i></div>
      <p class="ps-side-cap">Кредитный рейтинг</p></div>`})}
    <button class="btn outline s" onClick=${()=>setPsOpen(true)}>Открыть отчёт</button></section>`;
}
/* Шаги анкеты по участникам: у каждого свои «Персональные данные» и «Семья и доход» (у созаёмщика — «Доход и работа»), подпись — имя участника */
function StepsNav({current}){
  const {done:md,who,partOf,parts,flatSteps,doneOf,switchTo}=useApp();
  const names={personal:'Персональные данные',income:'Семья и доход'};
  const multi=parts.length>1;
  const items=[{k:'podbor',n:'Подбор условий',pid:'main',d:!!md.podbor},
    ...flatSteps().map(x=>{const q=partOf(x.pid);return {...x,n:x.pid!=='main'&&x.k==='income'?'Доход и работа':names[x.k],
      sub:multi?(q.name?(([l,f])=>l+(f?' '+f[0]+'.':''))(q.name.split(' ')):'Новый участник')+' · '+(x.pid==='main'?'заёмщик':'созаёмщик'):null,d:doneOf(x.pid,x.k)}}),
    ...STEPS.filter(s=>s[0]==='signing').map(([k,n])=>({k,n,pid:'main',d:!!md[k]}))];
  const firstOpen=items.find(x=>!x.d);
  const isCur=x=>x.k===current&&(x.k==='podbor'||x.k==='signing'||x.pid===who);
  const open=x=>{if(x.k==='podbor'||x.k==='signing')return go(x.k);if(x.pid!==who)switchTo(x.pid,x.k);go(x.k)};
  return html`<section class="side-card"><h4>Шаги анкеты</h4><div class="steps">${items.map((x,i)=>{const cur=isCur(x);
    const t=html`<span class="t">${x.n}${x.sub&&html`<small>${x.sub}</small>`}</span>`;
    return x.d&&!cur?html`<button class="step done" key=${i} onClick=${()=>open(x)}><span class="n">${ic.check(14)}</span>${t}${ic.chevR(18)}</button>`
      :!cur&&(x===firstOpen||(x.k!=='signing'&&items.find(y=>y.pid===x.pid&&y.k!=='podbor'&&!y.d)===x))?html`<button class="step next" key=${i} onClick=${()=>open(x)}><span class="n">${i+1}</span>${t}${ic.chevR(18)}</button>`
      :html`<div class=${'step'+(cur?' cur':' locked')} key=${i} aria-current=${cur?'step':null} aria-disabled=${!cur}><span class="n">${i+1}</span>${t}</div>`})}</div></section>`;
}
/* Помощь: компактная строка с экспертом; чат открывается в модалке, история и непрочитанные живут в Root */
const EXPERT={name:'Елена Смирнова',ini:'ЕС',role:'Ипотечный эксперт'};
/* «Вопрос эксперту» — язычок у правого края экрана; по нажатию справа выезжает чат */
function ExpertTab(){
  const {chat,setChatOpen,chatOpen}=useApp(); const n=chat.unread;
  return html`<button class=${'xp-tab'+(chatOpen?' open':'')} onClick=${()=>setChatOpen(true)} aria-label=${'Вопрос эксперту'+(n?', новых сообщений: '+n:'')} title="Вопрос эксперту">
    ${ic.msgQ(30)}${n?html`<span class="xp-n">${n}</span>`:''}</button>`;
}
function HelpCard(){
  const {chat,setChatOpen}=useApp(); const n=chat.unread;
  return html`<button class="help-row" onClick=${()=>setChatOpen(true)} aria-label=${'Чат с экспертом'+(n?', новых сообщений: '+n:'')}>
    <span class="help-ava">${EXPERT.ini}<i class="dot" aria-hidden="true"></i></span>
    <span class="help-t"><b>Вопрос эксперту</b><small>${chat.typing?'Печатает…':n?'Новый ответ в чате':'Онлайн · ответ за ~5 мин'}</small></span>
    ${n?html`<span class="help-n">${n}</span>`:html`<span class="help-go">${ic.msg(18)}</span>`}</button>`;
}
const CHAT_TOPICS={podbor:['Почему банк не подходит по параметрам?','Как работает субсидия застройщика?','Можно ли снизить ставку?'],
  personal:['Что делать, если паспорт не распознаётся?','Нужен ли СНИЛС созаёмщику?'],family:['Нужно ли согласие супруга?','Брачный договор — что прикладывать?'],
  income:['Какие справки о доходе принимают банки?','Как учесть доход по ГПХ?'],signing:['Клиент не получил СМС — что делать?','Когда банк ответит по заявке?']};
const chatReply=t=>{t=t.toLowerCase();
  if(/субсид|ставк/.test(t))return 'Посмотрела заявку: по выбранным банкам ставку можно снизить на 0,3–1 п.п. через субсидию застройщика или зарплатный проект. Пришлю расчёт в чат в течение 10 минут.';
  if(/не подходит|параметр/.test(t))return 'Чаще всего мешает первый взнос ниже минимума банка или возраст клиента на конец срока. Откройте банк в подборке — внутри можно поменять срок и взнос именно для него.';
  if(/паспорт|снилс|документ|справк/.test(t))return 'Подойдёт скан или фото разворота без бликов, до 10 МБ. Если распознавание не сработало — заполните поля вручную, банк сверит их при подаче.';
  if(/супруг|брачн/.test(t))return 'Если супруг не созаёмщик, большинству банков нужно нотариальное согласие на залог. При брачном договоре с раздельным режимом — приложите его скан вместо согласия.';
  if(/смс|подпис/.test(t))return 'Проверьте номер клиента на шаге подписания и отправьте код повторно через минуту. Если не поможет — подключу поддержку, напишите удобное время.';
  return 'Спасибо, вижу вашу заявку. Разберусь и отвечу здесь же — обычно это занимает до 5 минут.'};
function ChatModal(){
  const {chat,sendChat,setChatOpen,dealId,say}=useApp();
  const step=(location.hash.slice(1)||'podbor'), stepName=(STEPS.find(x=>x[0]===step)||[,'Подбор условий'])[1];
  const [text,setText]=useState(''); const [ctx,setCtx]=useState(true); const box=useRef(null); const ta=useRef(null);
  const close=()=>setChatOpen(false);
  useEffect(()=>{const el=box.current;el&&(el.scrollTop=el.scrollHeight)},[chat.msgs.length,chat.typing]);
  useEffect(()=>{ta.current&&ta.current.focus()},[]);
  const send=(t,file)=>{const v=(t||'').trim();if(!v&&!file)return;sendChat({text:v,file,ctx:ctx&&!chat.msgs.some(m=>m.ctx)?'Заявка № '+dealId+' · '+stepName:null});setText('');ta.current&&(ta.current.style.height='')};
  const onKey=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send(text)}};
  const grow=e=>{setText(e.target.value);const t=e.target;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,120)+'px'};
  const topics=CHAT_TOPICS[step]||CHAT_TOPICS.podbor;
  return html`<div class="overlay xp-drawer" onMouseDown=${e=>{if(e.target===e.currentTarget)close()}} onKeyDown=${e=>e.key==='Escape'&&close()}>
    <div class="modal chat" role="dialog" aria-modal="true" aria-labelledby="chat-t">
      <div class="chat-h"><span class="help-ava">${EXPERT.ini}<i class="dot"></i></span>
        <div class="chat-ht"><h2 id="chat-t">${EXPERT.name}</h2><small>${EXPERT.role} · ${chat.typing?'печатает…':'онлайн, отвечает за ~5 мин'}</small></div>
        <button class="close" onClick=${close} aria-label="Закрыть">${ic.x(18)}</button></div>
      <div class="chat-body" ref=${box} aria-live="polite">
        <div class="msg in"><p>Здравствуйте! Помогу с подбором банков, документами и требованиями к заёмщикам. Заявку видно с моей стороны — пересказывать не нужно.</p></div>
        ${chat.msgs.map((m,i)=>html`<div key=${i} class=${'msg '+m.from}>
          ${m.ctx&&html`<span class="msg-ctx">${ic.file(12)} ${m.ctx}</span>`}
          ${m.file&&html`<span class="msg-file">${ic.clip(14)} ${m.file}</span>`}
          ${m.text&&html`<p>${m.text}</p>`}<time>${m.at}</time></div>`)}
        ${chat.typing&&html`<div class="msg in typing" aria-label="Эксперт печатает"><i></i><i></i><i></i></div>`}
        ${!chat.msgs.length&&html`<div class="chat-topics">${topics.map(t=>html`<button class="qchip" onClick=${()=>send(t)}>${t}</button>`)}</div>`}
      </div>
      <div class="chat-foot">
        ${ctx&&!chat.msgs.some(m=>m.ctx)&&html`<div class="chat-ctx">${ic.file(14)}<span>Приложим заявку № ${dealId} · ${stepName}</span><button aria-label="Не прикладывать заявку" onClick=${()=>setCtx(false)}>${ic.x(14)}</button></div>`}
        <div class="chat-in">
          <label class="chat-ic" aria-label="Прикрепить файл">${ic.clip(18)}<input type="file" hidden onChange=${e=>{const f=e.target.files[0];f&&send(text,f.name);e.target.value=''}}/></label>
          <textarea ref=${ta} rows="1" placeholder="Напишите вопрос" value=${text} onInput=${grow} onKeyDown=${onKey} aria-label="Сообщение"></textarea>
          <button class="chat-send" disabled=${!text.trim()} onClick=${()=>send(text)} aria-label="Отправить">${ic.send(18)}</button></div>
        <p class="chat-faq">Работаем ежедневно 9:00–21:00 МСК · <a class="link" href="#" onClick=${e=>{e.preventDefault();say('Раздел FAQ — вне прототипа')}}>Частые вопросы</a></p>
      </div></div></div>`;
}
function StepFooter(){
  return html`<span class="autosave">${ic.done2(16)}Изменения сохраняются автоматически</span>`;
}
const initials=n=>(n||'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?';
/* Участники заявки: заёмщик заполняется первым, созаёмщики — после него */
function Participants({step}){
  const {who,parts,partOf,switchTo,removePart,co,setCo,say,prescore,setPsOpen}=useApp();
  const ps=pid=>pplOf(prescore).find(p=>p.pid===pid);
  const mainDone=partOf('main').filled;
  const list=parts.map(p=>{const x=partOf(p.id),cur=x.id===who;
    return {...x,cur,removable:p.id!=='main',
      state:cur?['Заполняется','accent']:x.filled?['Заполнено','success']:x.id!=='main'&&!mainDone?['После заёмщика','']:['Не заполнено','warning']}});
  const add=()=>{if(list.length>=4){say('В заявке может быть до 4 участников');return}setCo(o=>[...o,{id:'c'+Date.now(),name:''}]);say('Созаёмщик добавлен — его анкету заполним после заёмщика, или переключитесь на него сейчас')};
  return html`<section class="card parts"><div class="parts-head"><h2>Участники заявки</h2>
      <button class="btn outline s" onClick=${add}>${ic.plus(16)} Добавить созаёмщика</button></div>
    <div class="parts-list">${list.map((p,i)=>html`<div class=${'part'+(p.cur?' cur':' sw')} key=${p.id} aria-current=${p.cur?'true':null} onClick=${()=>!p.cur&&switchTo(p.id,step)}>
      <span class="avatar">${p.name?initials(p.name):i+1}</span>
      <div class="tx"><b title=${p.name}>${p.name||(p.id==='spouse'?'Супруг(а)':'Новый участник')}</b><div class="meta"><small>${p.id==='spouse'&&!p.name?'Созаёмщик':p.role}</small><${Badge} tone=${p.state[1]}>${p.state[0]}<//>${p.id!=='main'&&!p.a.useIncome&&html`<span class="noinc">Доход не учитывается</span>`}</div>
        <div class="part-acts">${(()=>{const r=ps(p.id);if(!r)return null;
          const lv=scoreLvl(r.score),warn=r.checks.length;
          return html`<button class="ps-mini" onClick=${e=>{e.stopPropagation();setPsOpen(true)}} title="Открыть отчёт по рейтингу">${ic.gauge(14)}<span>Рейтинг</span><b class=${'num sc-'+lv[1]}>${r.score}</b><span class=${'lvl xs '+lv[1]}>${lv[0]}</span>${warn?html`<span class="ps-warn">${ic.info(12)} ${warn} ${plural(warn,'замечание','замечания','замечаний')}</span>`:''}</button>`})()}</div></div>
      ${p.removable&&html`<button class="part-x" aria-label="Убрать созаёмщика" onClick=${e=>{e.stopPropagation();removePart(p.id);p.id==='spouse'&&say('Супруг(а) больше не созаёмщик — переключатель в «Семейном положении» выключен')}}>${ic.x(16)}</button>`}
    </div>`)}</div></section>`;
}
/* Шапка страницы по библиотеке (Header Page, B.DB.HP.01): ссылка назад, заголовок с настройками, номер документа,
   описание, иконки-действия и «ещё» справа; снизу — вкладки, степпер, кнопки или произвольный блок.
   Всё, кроме заголовка, необязательно: передаём только нужное, остальное заложено на будущее */
function PageHeader({back,title,onSettings,docLabel,docNo,docLink,desc,actions=[],more=[],tabs,tab,onTab,stepper,buttons=[],children}){
  const [mo,setMo]=useState(false); const mRef=useRef(); useOutside(mRef,()=>setMo(false),mo);
  const [copied,setCopied]=useState(false);
  const copy=()=>{try{navigator.clipboard.writeText(String(docNo)).catch(()=>{})}catch(e){}setCopied(true);setTimeout(()=>setCopied(false),1500)};
  return html`<header class="phd">
    <div class="ph-top"><div class="ph-main">
      ${back&&html`<a class="link ph-back" href="#" onClick=${e=>{e.preventDefault();back.onClick()}}>${ic.chevL(14)}${back.label}</a>`}
      <div class="ph-title"><h1>${title}</h1>${onSettings&&html`<button class="ph-ic sm" aria-label="Настройки" onClick=${onSettings}>${ic.gear(18)}</button>`}</div>
      ${docNo!=null&&html`<div class="ph-doc"><span>${docLabel||'Номер'}</span><button class="ph-no" title="Скопировать номер" onClick=${copy}>${copied?'Скопировано':docNo}</button>
        ${docLink&&html`<a class="link" href="#" onClick=${e=>{e.preventDefault();docLink.onClick()}}>${docLink.label}</a>`}</div>`}
      ${desc&&html`<p class="ph-desc">${desc}</p>`}
    </div>
    ${(actions.length||more.length)&&html`<div class="ph-acts">
      ${actions.map(a=>html`<button class=${'ph-ic'+(a.on?' on':'')} aria-label=${a.label} title=${a.label} aria-pressed=${a.on==null?null:!!a.on} onClick=${a.onClick}>${a.icon}</button>`)}
      ${more.length>0&&html`<div class="anchor" ref=${mRef}><button class="ph-ic" aria-label="Ещё" aria-expanded=${mo} onClick=${()=>setMo(!mo)}>${ic.dots(20)}</button>
        ${mo&&html`<div class="pop ph-menu" role="menu">${more.map(m=>html`<button role="menuitem" class=${m.danger?'danger':''} onClick=${()=>{setMo(false);m.onClick()}}>${m.icon||''}${m.label}</button>`)}</div>`}</div>`}
    </div>`}</div>
    ${(tabs||stepper||buttons.length||children)&&html`<div class=${'ph-bottom'+(stepper?' has-steps':'')}>
      ${tabs&&html`<div class="ph-tabs" role="tablist">${tabs.map(t=>html`<button role="tab" aria-selected=${tab===t[0]} class=${tab===t[0]?'on':''} onClick=${()=>onTab(t[0])}>${t[1]}</button>`)}</div>`}
      ${stepper&&html`<ol class="ph-steps">${stepper.map((st,i)=>html`<li class=${st.state} aria-current=${st.state==='cur'?'step':null}>${st.onClick&&st.state!=='off'?html`<button onClick=${st.onClick}>${st.state==='done'?ic.check(14):html`<span class="ph-n">${i+1}</span>`}${st.label}</button>`:html`<span>${st.state==='done'?ic.check(14):html`<span class="ph-n">${i+1}</span>`}${st.label}</span>`}</li>`)}</ol>`}
      ${children}
      ${buttons.length>0&&html`<div class="ph-btns">${buttons.map(b=>html`<button class=${'btn '+(b.primary?'primary':'outline')} onClick=${b.onClick}>${b.label}</button>`)}</div>`}
    </div>`}
  </header>`;
}
/* шапка заявки: одинаковая на подборе, анкете, подписании и статусе */
/* Шаги заявки в шапке: 3 этапа. «Заёмщик и созаёмщики» объединяет персональные данные и «Семья и доход» всех участников —
   внутри этапа под степпером строка подшагов по участникам. Ходить можно по пройденным этапам и по следующему открытому */
function useFlowSteps(current){
  const app=useApp(); const {done:md,who,partOf,parts,flatSteps,doneOf,switchTo}=app;
  const sub=flatSteps(), multi=parts.length>1, inParts=current==='personal'||current==='income'||current==='family';
  const partsDone=sub.every(x=>doneOf(x.pid,x.k)), firstSub=sub.find(x=>!doneOf(x.pid,x.k))||sub[0];
  const openSub=x=>{if(x.pid!==who)switchTo(x.pid,x.k);go(x.k)};
  const top=[{k:'podbor',label:'Подбор условий',d:!!md.podbor},{k:'parts',label:parts.length>1?'Заёмщик и созаёмщики':'Заёмщик',d:partsDone},{k:'signing',label:app.sber?'Отправка в банк':'Подписание и отправка',d:!!md.signing}];
  const curK=current==='podbor'?'podbor':current==='signing'?'signing':inParts?'parts':null;
  /* вперёд — только на соседний этап: с подбора (проверка как у «Продолжить») или когда текущий этап уже пройден */
  /* с подбора дальше — только когда выбран хотя бы один банк */
  const ci=top.findIndex(x=>x.k===curK), cand=top[ci+1], firstOpen=cand&&!cand.d&&(curK==='podbor'?app.selected.size>0:top[ci].d)?cand:null;
  const stepper=curK?top.map(x=>({label:x.label,state:x.k===curK?'cur':x.d?'done':x===firstOpen?'next':'off',
    /* с подбора вперёд — как «Продолжить» внизу: та же проверка банков и сохранение параметров */
    onClick:x.k===curK?null:()=>curK==='podbor'&&x.k!=='podbor'?(document.querySelector('.bottom .btn.primary')||{click:()=>{}}).click():x.k==='parts'?openSub(firstSub):go(x.k)})):null;
  const names={personal:'Персональные данные',income:'Семья и доход'};
  const subs=inParts?sub.map(x=>{const q=partOf(x.pid),d=doneOf(x.pid,x.k),cur=x.k===current&&x.pid===who,
      nm=x.pid!=='main'&&x.k==='income'?'Доход и работа':names[x.k];
      const avail=d||cur||sub.find(y=>y.pid===x.pid&&!doneOf(y.pid,y.k))===x;
      return {label:nm,who:multi?(q.name?shortFio(q.name):'Новый участник'):null,role:x.pid==='main'?'заёмщик':'созаёмщик',d,cur,avail,onClick:()=>openSub(x)}}):null;
  return {stepper,subs,multi};
}
function AppPageHeader({current,viewBank,reviewStep}){
  const app=useApp(); const {dealId,ldeal,a,co,prescore,setPsOpen}=app;
  let {stepper,subs,multi}=useFlowSteps(current);
  /* после отправки: шаги — для просмотра того, что ушло в банк (без правки) */
  if(viewBank&&app.sentSnap[viewBank]){const snap=app.sentSnap[viewBank],many=snap.people.length>1;
    stepper=[['podbor','Подбор условий'],['parts',many?'Заёмщик и созаёмщики':'Заёмщик'],['signing','Подписание и отправка']].map(([k,l])=>({label:l,state:reviewStep===k?'cur':'done',
      onClick:reviewStep===k?null:()=>{app.setReview({bank:viewBank,step:k});go('review')}}))}
  const fromList=String(ldeal.id).startsWith('ps-');
  const ppl=['Заёмщик — '+(a.fio&&a.fio.trim()?shortFio(a.fio):'не указан'),...co.map(c=>'Созаёмщик — '+(c.name?shortFio(c.name):'не указан'))];
  return html`<${PageHeader} back=${fromList?{label:'Ипотечные заявки',onClick:()=>go('')}:{label:'Карточка сделки',onClick:()=>go('deal')}}
    title="Ипотечная заявка" docLabel="Номер заявки" docNo=${dealId}
    desc=${ppl.join(', ')}
    more=${[prescore&&{label:'Отчёт по рейтингу',icon:ic.gauge(16),onClick:()=>setPsOpen(true)},{label:'Ипотечные заявки',icon:ic.file(16),onClick:()=>go('')}].filter(Boolean)}
    stepper=${stepper}>
  <//>`;
}
/* Шапка флоу новой заявки: возврат к списку + горизонтальные шаги */
function FlowHead({current,steps,inParts}){
  const {done,dealId,prescore,ldeal}=useApp(); const idx=STEPS.findIndex(s=>s[0]===current);
  /* заявка из прескоринга в листинге — без карточки сделки, возвращаемся в список заявлений */
  const fromList=String(ldeal.id).startsWith('ps-');
  const {psOpen:pm,setPsOpen:setPm}=useApp();
  return html`<div class="flow-head">
    <${AppPageHeader} current=${current}/>
    ${pm&&html`<${PrescoreModal} onClose=${()=>setPm(false)}/>`}
    ${steps&&html`<ol class="hsteps">${STEPS.map(([k,n],i)=>{const d=done[k]&&i!==idx;return html`<li class=${i===idx?'cur':d?'done':''}>
      ${d?html`<button onClick=${()=>go(k)}><span class="n">${ic.check(12)}</span>${n}</button>`:html`<span><span class="n">${i+1}</span>${n}</span>`}</li>`})}</ol>`}
  </div>`;
}
/* Чья анкета открыта — показываем, когда в заявке больше одного участника */
/* Шапка анкеты: явно показываем, чью анкету заполняем — роль, ФИО и кредитный рейтинг из прескоринга */
/* Кредитный рейтинг участника: кольцо-шкала + балл и уровень; по клику — отчёт по рейтингу */
function ScoreChip({score}){
  const {setPsOpen}=useApp(); const lv=scoreLvl(score), R=15, C=2*Math.PI*R, part=Math.max(0,Math.min(1,score/999));
  return html`<button class=${'sc-chip sc-'+lv[1]} onClick=${()=>setPsOpen(true)} title="Открыть отчёт по рейтингу" aria-label=${'Кредитный рейтинг '+score+' из 999, '+lv[0].toLowerCase()+'. Открыть отчёт'}>
    <svg class="sc-ring" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r=${R} fill="none" stroke-width="4" class="sc-ring-bg"/>
      <circle cx="18" cy="18" r=${R} fill="none" stroke-width="4" stroke="currentColor" stroke-linecap="round" stroke-dasharray=${C} stroke-dashoffset=${C*(1-part)} transform="rotate(-90 18 18)"/></svg>
    <span class="sc-tx"><b>${score}</b><small>${lv[0]} рейтинг</small></span><span class="sc-go">${ic.chevR(16)}</span></button>`;
}
/* Кредитный рейтинг участника — мини-аккордеон: свёрнут — кольцо, балл, уровень и итог по рискам; раскрыт — 6 ключевых сигналов БКИ и полный отчёт */
/* иконка-кольцо как у рейтинга участника: дорожка + заполненная дуга */
const ringIc=(sz=20)=>html`<svg class="ring-ic" width=${sz} height=${sz} viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" opacity=".22"/>
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="56.5" stroke-dashoffset="12" transform="rotate(-90 12 12)"/></svg>`;
function ScoreAcc({r,role,name}){
  const {setPsOpen}=useApp(); const [open,setOpen]=useState(false);
  const who=html`<span class="sc-who"><small>${role}</small><b>${name}</b></span>`;
  if(!r)return html`<div class="sc-acc none"><div class="sc-acc-h">${who}</div></div>`;
  const lv=scoreLvl(r.score), R=15, C=2*Math.PI*R, part=Math.max(0,Math.min(1,r.score/999));
  const keys=r.report?psKey(r.report):[], flags=keys.filter(k=>k[2]!=='ok').length;
  return html`<div class=${'sc-acc sc-'+lv[1]+(open?' open':'')}>
    <button class="sc-acc-h" aria-expanded=${open} onClick=${()=>setOpen(!open)}>
      ${who}
      <span class="sc-score"><svg class="sc-ring" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r=${R} fill="none" stroke-width="4" class="sc-ring-bg"/>
        <circle cx="18" cy="18" r=${R} fill="none" stroke-width="4" stroke="currentColor" stroke-linecap="round" stroke-dasharray=${C} stroke-dashoffset=${C*(1-part)} transform="rotate(-90 18 18)"/></svg>
        <span class="sc-acc-t"><small>Кредитный рейтинг</small><span><b>${r.score}</b> из 999 · <span class="sc-lv">${lv[0]}</span></span></span></span>
      <span class=${'sc-acc-f'+(flags?' warn':'')}>${flags?ic.info(14):ic.check(14)}${flags?flags+' '+plural(flags,'замечание','замечания','замечаний'):'Без рисков'}</span>
      <span class="sc-acc-chev">${ic.chev(18)}</span></button>
    ${open&&html`<div class="sc-acc-b"><div class="ps-key">${keys.map(([t,v,k])=>html`<div class=${'ps-k '+k}><span>${t}</span><b>${k==='ok'?ic.check(12):ic.info(12)}${v}</b></div>`)}</div>
      <button class="link sc-acc-more" onClick=${()=>setPsOpen(true)}>${ic.gauge(16)} Полный отчёт БКИ</button></div>`}
  </div>`;
}
function WhoBar({step}){
  const {who,partOf,prescore,setA}=useApp(); if(!['personal','family','income'].includes(step))return null;
  const p=partOf(who), r=pplOf(prescore).find(x=>x.pid===p.id), lv=r&&scoreLvl(r.score);
  return html`<div class="who-wrap"><${ScoreAcc} r=${r} role=${p.role} name=${p.name||(p.id==='spouse'?'Супруг(а)':'Новый участник')}/>
</div>`;
}
function AnketaPage({step,children,onNext,extraSide,alert,primary='Продолжить'}){
  const {flowBack,who,selected,setSelected,sent,say}=useApp(); const idx=STEPS.findIndex(s=>s[0]===step);
  const rmBank=n=>{if(sent.some(x=>x.name===n)){say('В '+n+' заявка уже отправлена — убрать банк нельзя');return}if(selected.size<2){say('В заявке должен остаться хотя бы один банк');return}setSelected(o=>{const x=new Set(o);x.delete(n);return x})};
  const back=who!=='main'?['Назад',null]:idx===0?['Вернуться к выбору банков','']:['Назад',STEPS[idx-1][0]];
  const inParts=step==='personal'||step==='income';
  return html`<${AppHeader}/><main class="wrap"><${FlowHead} current=${step} inParts=${step!=='signing'}/><div class="layout">
    <div class="main-col">${inParts?html`<${PartsAccordion} step=${step} onNext=${onNext}>${children}<//>`
      :html`<section class="card pad32 stack-24 anketa"><${WhoBar} step=${step}/>${children}</section>`}</div>
    <aside class="side"><${PickedBanks} onRemove=${rmBank}/>${extraSide}</aside></div><${ExpertTab}/></main>
    <${BottomBar} alert=${alert} left=${inParts&&html`<${AddCoButton}/>`} secondary=${back[0]} onSecondary=${()=>back[1]===null||inParts?flowBack(step):go(back[1])} primary=${primary} onPrimary=${()=>{if(inParts)PACC.scroll=true;onNext()}}/>`;
}
/* «Заёмщик и созаёмщики»: у каждого участника аккордеоны «Персональные данные» → «Семья и доход» (у созаёмщика — «Занятость» / «Доход и работа»).
   Открыт один блок; «Далее» сохраняет его, сворачивает и открывает следующий незаполненный (тот же flowNext, что у «Продолжить») */
const PACC={scroll:false};
function PartsAccordion({step,onNext,children}){
  const app=useApp(); const {parts,partOf,who,doneOf,switchTo,flatSteps,removePart,say,prescore}=app;
  const sub=flatSteps(); const multi=parts.length>1;
  const names={personal:'Персональные данные',income:'Семья и доход'};
  /* открытый блок можно свернуть кликом по заголовку; после «Далее» — прокрутка к новому открытому блоку, а не наверх страницы */
  const [folded,setFolded]=useState(false);
  /* страница пересоздаётся при смене шага, поэтому «прокрутить к блоку» помним вне компонента */
  useEffect(()=>{setFolded(false);if(!PACC.scroll)return;PACC.scroll=false;
    const t=setTimeout(()=>{const el=document.querySelector('.pacc-i.open');if(!el)return;const y=el.getBoundingClientRect().top+window.scrollY-88;window.scrollTo({top:y,behavior:'smooth'});
      const f=el.querySelector('.pacc-body input,.pacc-body button.field');f&&f.focus({preventScroll:true})},120);return ()=>clearTimeout(t)},[who,step]);
  return html`<div class="pacc">${parts.map(pt=>{const q=partOf(pt.id),mine=sub.filter(x=>x.pid===pt.id),r=pplOf(prescore).find(x=>x.pid===pt.id),lv=r&&scoreLvl(r.score);
    return html`<section class="pacc-part" key=${pt.id} aria-label=${q.role+': '+(q.name||'новый участник')}>
      ${pt.id===who?html`<${WhoBar} step=${step}/>`
        :html`<${ScoreAcc} r=${r} role=${q.role} name=${q.name||(pt.id==='spouse'?'Супруг(а)':'Новый участник')}/>`}
      ${mine.map((x,i)=>{const cur=x.pid===who&&x.k===step,open=cur&&!folded,d=doneOf(x.pid,x.k);
        const avail=d||mine.find(y=>!doneOf(y.pid,y.k))===x;
        const title=x.pid!=='main'&&x.k==='income'?'Доход и работа':names[x.k];
        const head=html`<span class=${'pacc-n'+(d&&!open?' done':'')}>${d&&!open?ic.check(14):i+1}</span><span class="pacc-t">${title}</span>
          ${d&&!open?html`<span class="pacc-st">Заполнено</span>`:''}<span class="pacc-chev">${ic.chev(18)}</span>`;
        return html`<div class=${'pacc-i'+(open?' open':'')+(cur?' cur':'')+(avail||cur?'':' off')} key=${x.k}>
          ${cur?html`<button class="pacc-h" aria-expanded=${open} onClick=${()=>setFolded(!folded)}>${head}</button>`
            :html`<button class="pacc-h" aria-expanded="false" disabled=${!avail} onClick=${()=>{PACC.scroll=true;switchTo(x.pid,x.k);go(x.k)}}>${head}</button>`}
          ${open&&html`<div class="pacc-body stack-24 anketa">${children}
            <div class="pacc-foot"><button class="btn primary" onClick=${()=>{PACC.scroll=true;onNext()}}>Далее</button></div></div>`}</div>`})}
      ${pt.id!=='main'&&html`<button class="link pacc-rm" onClick=${()=>{removePart(pt.id);say((q.name||'Созаёмщик')+' убран из заявки')}}>${ic.trash(14)} Убрать созаёмщика</button>`}
    </section>`})}</div>`;
}
/* футер этапа: добавить созаёмщика (всего до 4 участников) — из базы физлиц или нового */
function AddCoButton(){
  const {parts,say}=useApp(); const [open,setOpen]=useState(false); const left=4-parts.length;
  if(left<1)return null;
  return html`<button class="btn outline" onClick=${()=>setOpen(true)}>${ic.plus(18)} Добавить созаёмщика</button>
    ${open&&html`<${AddCoModal} onClose=${()=>setOpen(false)} onPicked=${()=>setOpen(false)}/>`}`;
}
/* run validation; returns true if ok */
/* Якорь к первому полю с ошибкой: скроллим к самому верхнему и ставим в него фокус */
const toFirstErr=()=>setTimeout(()=>{const root=document.querySelector('.overlay .modal')||document.querySelector('main')||document;
  const el=root.querySelector('.field.err,.upz.err,.err-text');if(!el)return;
  const box=el.classList.contains('err-text')?(el.previousElementSibling||el):el;
  box.scrollIntoView({block:'center',behavior:'smooth'});
  const inp=box.matches('input,button')?box:box.querySelector('input,textarea,button');inp&&inp.focus({preventScroll:true})},40);
function useValidation(){
  const [errs,setErrs]=useState({}); const [tried,setTried]=useState(false);
  const run=(rules)=>{const e={};for(const [k,msg] of Object.entries(rules)) if(msg) e[k]=msg; setErrs(e); setTried(true); if(Object.keys(e).length)toFirstErr(); return !Object.keys(e).length};
  return {errs,tried,run,setErrs,clear:k=>setErrs(o=>{const n={...o};delete n[k];return n})};
}
/* Названия полей для плашки ошибок — чтобы было понятно, что именно не заполнено */
const FIELD_NAMES={marital:'Семейное положение',empType:'Тип занятости',contract:'Вид трудового договора',proof:'Подтверждение дохода',doc_ndfl:'Справка о доходах',doc_work:'Трудовая или договор',doc_second:'Второй документ',sdoc:'Свидетельство о рождении',kids:'Несовершеннолетние дети',cbd:'Дата рождения ребёнка',cdoc:'Свидетельство о рождении',kidsRule:'Условия семейной ипотеки',passport:'Паспорт',fio:'ФИО',birthDate:'Дата рождения',birthPlace:'Место рождения',passNum:'Серия и номер',passDate:'Когда выдан',passCode:'Код подразделения',passWho:'Кем выдан',regAddr:'Адрес регистрации',
  phone:'Номер телефона',snils:'СНИЛС',email:'Электронная почта',inn:'ИНН физлица',factAddr:'Фактический адрес',
  income:'Основной доход',org:'Организация',orgInn:'ИНН организации',position:'Должность',workPhone:'Рабочий телефон',startDate:'Дата начала работы',
  eduLevel:'Образование',expYears:'Общий трудовой стаж',jobs3:'Мест работы за 3 года',exp5:'Стаж за последние 5 лет',prevSer:'Серия предыдущего паспорта',prevNo:'Номер предыдущего паспорта',prevDate:'Когда выдан предыдущий паспорт',monthsHere:'Месяцев на текущем месте',level:'Уровень образования',year:'Год окончания',place:'Учебное заведение'};
const JOB_NAMES={jorg:'организация',jinn:'ИНН организации',jpos:'должность',jstart:'дата начала работы',jincome:'доход'};
const fieldName=k=>{if(FIELD_NAMES[k])return FIELD_NAMES[k];const m=/^(j[a-z]+)(\d+)$/.exec(k);if(m&&JOB_NAMES[m[1]])return 'Доп. место работы'+(+m[2]?' '+(+m[2]+1):'')+': '+JOB_NAMES[m[1]];
  const e=/^([a-z]+)(\d+)$/.exec(k);return e&&FIELD_NAMES[e[1]]?FIELD_NAMES[e[1]]:null};
const listRu=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' и '+a[a.length-1];
const firstErrAlert=(errs,title)=>{const keys=Object.keys(errs);if(!keys.length)return null;
  const raw=keys.map(fieldName),names=[...new Set(raw.filter(Boolean))].map(n=>'«'+n+'»');const shown=names.slice(0,3),rest=names.length-shown.length+raw.filter(x=>!x).length;
  const txt=!shown.length?`Проверьте поля, отмеченные красным: ${keys.length} ${plural(keys.length,'поле требует','поля требуют','полей требуют')} внимания`
    :names.length===1&&rest===0?`Заполните поле ${shown[0]}`
    :`Проверьте ${rest>0?'поля '+shown.join(', ')+' и ещё '+rest:'поля '+listRu(shown)}`;
  return html`<${Alert} type="warning" title=${title}>${txt}<//>`};

/* ---------- 1.0 Подбор условий ---------- */
/* «Клиент и платёжеспособность» из подбора → те же поля анкеты заёмщика */
const clientToAnketa=(f,o)=>!f.clTouched?o:({...o,
  ...(f.birth?{birthDate:f.birth}:{}),gender:f.sex||o.gender,empType:f.emp||o.empType,
  proof:f.proof==='Без подтверждения дохода'?'По 2 документам | Без подтверждения дохода':(f.proof||o.proof),
  ...(f.salaryBank&&f.salaryBank!=='Не выбран'?{salaryBank:f.salaryBank}:{}),...(f.income>0?{income:String(f.income)}:{})});
function Podbor(){
  const app=useApp(); const {f:s,setF,selected,setSelected,calc,say,sent}=app;
  const set=p=>setF(o=>({...o,...p}));
  const [open,setOpen]=useState(null);
  const [modal,setModal]=useState(null); const [bankInfo,setBankInfo]=useState(null);
  const [ftab,setFtab]=useState('all'); const [q,setQ]=useState(''); const [sort,setSort]=useState('По комиссии платформы'); const [page,setPage]=useState(1);
  const [errs,setErrs]=useState({}); const [needBanks,setNeedBanks]=useState(false);
  const [clOpen,setClOpen]=useState(false);
  const clFilled=[s.birth,s.salaryBank!=='Не выбран',s.income>0,s.oblig>0].filter(Boolean).length;
  const freeIncome=s.income>0?s.income-s.oblig:0;
  useEffect(()=>setPage(1),[ftab,q,sort]);
  const isFamily=/Семейная/.test(s.program);
  const minDownPct=/Семейная|IT|Военная/.test(s.program)?20:10;
  const downPct=s.price?Math.round(s.down/s.price*100):0;
  const checkPrice=()=>s.price<500000?'Минимальная стоимость — 500 000 ₽. Проверьте сумму: банки не выдают ипотеку на меньшие объекты':'';
  const checkDown=()=>downPct<minDownPct?`Для программы «${s.program}» взнос от ${minDownPct}% — это ${rub(s.price*minDownPct/100)}. Увеличьте взнос или добавьте сертификат`:'';
  useEffect(()=>{if(selected.size)setNeedBanks(false)},[selected]);
  const goNext=fn=>{if(!selected.size){setNeedBanks(true);return}fn()};
  const fitArgs={term:s.term,loan:calc.loan,downPct:s.price?(s.down+(s.certOn?s.certAmount:0))/s.price*100:0};
  const offers=calc.offers.map(o=>({...o,why:bankFit(bankLimits(BANKS.findIndex(b=>b[0]===o.name),s.program),fitArgs)}));
  const unfit=offers.filter(o=>o.why.length);
  let list=offers.filter(o=>!o.why.length).filter(o=>o.name.toLowerCase().includes(q.trim().toLowerCase()));
  if(ftab==='params') list=list.filter(o=>o.delta<0.6);
  if(ftab==='sel') list=list.filter(o=>selected.has(o.name));
  const sorters={'По комиссии платформы':(a,b)=>b.commission-a.commission,'По ставке':(a,b)=>a.rate-b.rate,'По платежу':(a,b)=>a.pay-b.pay,'По названию':(a,b)=>a.name.localeCompare(b.name)};
  list=[...list].sort(sorters[sort]);
  /* банки, куда уже отправили заявку, держим наверху списка */
  list=[...list.filter(o=>sent.some(x=>x.name===o.name)),...list.filter(o=>!sent.some(x=>x.name===o.name))];
  const per=6, shown=list.slice(0,page*per), rest=list.length-shown.length;
  const [unfitOpen,setUnfitOpen]=useState(false); const unfitShown=unfitOpen?unfit:unfit.slice(0,3);
  /* банк перестал подходить после смены параметров — снимаем выбор */
  useEffect(()=>{const bad=[...selected].filter(n=>unfit.some(u=>u.name===n)&&!sentOf(n));if(bad.length){setSelected(o=>{const x=new Set(o);bad.forEach(n=>x.delete(n));return x});say(bad.join(', ')+': не подходит под новые параметры — убрали из выбранных')}},[unfit.map(u=>u.name).join()]);
  const sentOf=n=>sent.find(x=>x.name===n);
  const toggleSel=n=>{if(sentOf(n)){say('В '+n+' заявка уже отправлена — убрать банк нельзя');return}setSelected(o=>{const x=new Set(o);x.has(n)?x.delete(n):x.add(n);return x})};
  const P=(id,trig,body,right)=>html`<${Anchor} id=${id} open=${open} setOpen=${setOpen} right=${right} trigger=${trig}>${body}<//>`;
  const n=selected.size;

  return html`<${AppHeader}/>
  <main class="wrap">
    <${FlowHead} current="podbor"/><div class="layout"><div class="main-col">
    <section class="card pad32 stack-20 pf-card">
      <div class="pf-head"><div class="stack" style=${{gap:'6px'}}><h1 class="sec">Подбор условий</h1><p class="desc" style=${{margin:0}}>Задайте параметры сделки — предложения банков ниже пересчитываются сразу</p></div>
        <button class="ghost-link" onClick=${()=>{setF(DEFAULT_FILTERS);say('Параметры сброшены')}}>${ic.reset(16)}Сбросить</button></div>
      <div class="pf">
        <${SelectField} sm label="Цель" value=${s.goal} items=${GOALS} onPick=${v=>set({goal:v})}/>
        <${SelectField} sm label="Программа" value=${s.program} items=${PROGRAMS.map(p=>p.n)} onPick=${v=>set({program:v})}/>
        <div class="pf-half"><${SelectField} sm label="Регион" value=${s.region} items=${REGIONS} onPick=${v=>set({region:v})}/></div>
        <${RangeField} id="f-price" label="Стоимость недвижимости" value=${s.price} min=${1000000} max=${50000000} step=${100000} error=${checkPrice()}
          onCommit=${v=>set({price:v,down:Math.min(s.down,v)})}/>
        <${RangeField} id="f-down" label="Первоначальный взнос" value=${s.down} min=${0} max=${90} error=${checkDown()}
          map=${{to:v=>s.price?v/s.price*100:0,from:p=>Math.round(s.price*p/100)}} aside=${v=>pctStr(s.price?v/s.price*100:0)}
          below=${(v,pick)=>html`<div class="qchips" role="group" aria-label="Быстрый выбор взноса">${DOWN_PICKS.map(q=>{const on=s.price&&Math.abs(v/s.price*100-q)<0.05;
            return html`<button class=${'qchip'+(on?' on':'')} aria-pressed=${!!on} onClick=${()=>pick(Math.round(s.price*q/100))}>${pctStr(q)}</button>`})}</div>`}
          onCommit=${v=>set({down:Math.min(v,s.price)})}/>
        <div class="pf-half"><${RangeField} id="f-term" label="Срок кредита" value=${s.term} unit="years" min=${1} max=${30} suffix=${v=>years(v).replace(/^\d+ /,'')}
          below=${(v,pick)=>html`<div class="qchips" role="group" aria-label="Быстрый выбор срока">${TERM_PICKS.map(q=>html`<button class=${'qchip'+(v===q?' on':'')} aria-pressed=${v===q} aria-label=${years(q)} onClick=${()=>pick(q)}>${q}</button>`)}</div>`}
          onCommit=${v=>set({term:Math.max(1,Math.min(30,v||1))})}/></div>
      </div>
      ${isFamily&&html`<div class="pf-kids"><span class="pf-lab">Детей</span>
        <div class="seg pf-seg" role="radiogroup" aria-label="Количество детей">${[1,2,3,4,5].map(k=>html`<button role="radio" aria-checked=${s.kids===k} class=${s.kids===k?'on':''} onClick=${()=>set({kids:k})}>${k===5?'5+':k}</button>`)}</div>
        <${Checkbox} showLabel checked=${s.kidsDisabled} onChange=${v=>set({kidsDisabled:v})} label="Ребёнок с инвалидностью до 18 лет"/>
        <p class="hint pf-hint">Хотя бы один ребёнок младше 7 лет на дату кредитного договора, с инвалидностью — до 18 лет</p></div>`}
      <div class="pf-opts">
        <${Switch} checked=${s.certOn} onChange=${v=>set({certOn:v})} label="Сертификат или маткапитал"/>
        <${Switch} checked=${s.subsidyOn} onChange=${v=>set({subsidyOn:v})} label="Субсидия застройщика"/>
      </div>
      ${s.certOn&&html`<div class="pf two">
        <${SelectField} sm label="Тип сертификата" value=${s.certType} items=${CERTS} onPick=${v=>set({certType:v})}/>
        <${RangeField} id="f-cert" label="Сумма сертификата · к собственным средствам" value=${s.certAmount} min=${0} max=${3000000} step=${10000} onCommit=${v=>set({certAmount:v})}/>
      </div>`}
      ${s.subsidyOn&&html`<div class="pf-sub">${s.domrf?html`<span class="subsidy-note">${ic.check(14)}Применено: ${s.domrf.label}</span>`:html`<span class="hint" style=${{margin:0}}>Выберите объект или размер снижения ставки по программе ДОМ.РФ</span>`}
        <button class="btn outline sm" onClick=${()=>setModal('domrf')}>${s.domrf?'Изменить условия':'Настроить условия ДОМ.РФ'}</button></div>`}
      <div class=${'pf-more'+(clOpen?' open':'')}>
        <button class="pf-more-h" aria-expanded=${clOpen} onClick=${()=>setClOpen(!clOpen)}>
          <span class="pf-more-t"><b>Клиент и платёжеспособность</b><span>${clOpen?'Точнее покажем ставку и доход, который ждёт банк':clFilled?'Заполнено '+clFilled+' из 4 · '+[s.emp,s.salaryBank!=='Не выбран'&&'зарплата в '+s.salaryBank,s.income>0&&'доход '+rub(s.income)].filter(Boolean).join(' · '):'Возраст, занятость, доход и зарплатный банк — необязательно'}</span></span>
          <span class="cp-chev">${ic.chev(18)}</span></button>
        ${clOpen&&html`<div class="pf pf-more-b">
          <div class="pf-half"><${Field} sm id="f-birth" label="Дата рождения" mask="date" value=${s.birth} onChange=${v=>set({clTouched:true,birth:v})}/></div>
          <div class="pf-half"><${SelectField} sm label="Пол" value=${s.sex} items=${SEXES} onPick=${v=>set({clTouched:true,sex:v})}/></div>
          <${SelectField} sm label="Тип занятости" value=${s.emp} items=${EMPLOYMENTS} onPick=${v=>set({clTouched:true,emp:v})}/>
          <${SelectField} sm label="Подтверждение дохода" value=${s.proof} items=${PROOFS} onPick=${v=>set({clTouched:true,proof:v})}/>
          <${SelectField} sm label="Зарплатный банк" value=${s.salaryBank} items=${['Не выбран',...BANKS.map(b=>b[0])]} onPick=${v=>set({clTouched:true,salaryBank:v})}
            helper=${SALARY_CUT[s.salaryBank]?'−'+String(SALARY_CUT[s.salaryBank]).replace('.',',')+' п.п. учтено в ставке':null}/>
          <${RangeField} id="f-income" label="Доход в месяц" value=${s.income} min=${0} max=${1000000} step=${5000} onCommit=${v=>set({clTouched:true,income:v})}/>
          <div><${RangeField} id="f-oblig" label=${html`Сумма обязательных платежей <span class="tip" tabindex="0" aria-label="Что входит">${ic.info(14)}<span class="tip-b" role="tooltip">Сумма расходов на аренду жилья, ежемесячные платежи по кредитам, алименты при наличии</span></span>`}
            value=${s.oblig} min=${0} max=${300000} step=${1000} onCommit=${v=>set({clTouched:true,oblig:v})}/></div>
        </div>`}
      </div>
    </section>
    <section class="card pad32 stack-24">
      <div class="row"><h1 class="sec">Предложения банков</h1><span class="badge num">${list.length}</span></div>
      <div class="offers-head" style=${{marginTop:0}}>
        <div class="ftabs">
          <button class=${ftab==='all'?'on':''} onClick=${()=>setFtab('all')}>Все</button>
          <button class=${ftab==='params'?'on':''} onClick=${()=>setFtab('params')}>По параметрам</button>
          <button class=${ftab==='sel'?'on':''} onClick=${()=>setFtab('sel')}>Выбрано: ${n}</button>
        </div>
        ${P('sort',(o,t)=>html`<${Chip} label="Сортировка:" value=${sort} active=${false} open=${o} onClick=${t}/>`,html`<div class="pop"><${Menu} items=${Object.keys(sorters)} value=${sort} onPick=${v=>{setSort(v);setOpen(null)}}/></div>`,true)}
      </div>
      <label class="search" for="q">${ic.search(18)}<input id="q" placeholder="Найти банк" value=${q} onInput=${e=>setQ(e.target.value)}/></label>
      <div>${shown.length?shown.map(o=>html`<article class=${'bank'+(sentOf(o.name)?' sent':selected.has(o.name)?' sel':'')} key=${o.name}>
          <div class="bank-id"><span class="avatar">${o.ini}</span><div><div class="row" style=${{gap:'8px'}}><b>${o.name}</b>${sentOf(o.name)&&html`<span class="sent-tag">${ic.send(12)} ${sentOf(o.name).status==='approved'?'Одобрено':'Отправлено'} · ${fmtAt(sentOf(o.name).at)}</span>`}</div><small>${s.program}</small></div></div>
          <div class="bank-act">${sentOf(o.name)?html`<span class="cb on locked" role="img" aria-label=${'Заявка в '+o.name+' уже отправлена'} title="Заявка уже отправлена — снять выбор нельзя">${ic.check(14)}</span>`:html`<${Checkbox} checked=${selected.has(o.name)} onChange=${()=>toggleSel(o.name)} label=${'Выбрать '+o.name}/>`}
            <button class="btn outline s" onClick=${()=>setBankInfo(o.name)}>Подробнее</button></div>
          <div class="metrics num">
            <div class="metric"><span>Ставка</span><b class=${calc.cut?'acc':''}>${pct(o.rate)}</b></div>
            <div class="metric"><span>Платёж в месяц</span><b>${rub(calc.payOf(o))}</b></div>
            <div class="metric"><span>Рекомендуемый доход</span><b>${rub(calc.payOf(o)/0.6)}</b></div>
          </div>${calc.custom(o.name)&&html`<p class="bank-custom">${ic.pen(14)}<span>Свои условия: ${years(calc.termOf(o.name))} · взнос ${pctStr(calc.downOf(o.name)/s.price*100)}</span></p>`}${PERKS[o.name]&&html`<ul class="perks" aria-label="Плюсы банка">${PERKS[o.name].map(t=>html`<li class=${o.salaryCut&&/зарплат/.test(t)?'on':''}>${ic.badgeCheck(14)}<span>${t}${o.salaryCut&&/зарплат/.test(t)?' · учтено в ставке':''}</span></li>`)}</ul>`}
          ${freeIncome>0&&freeIncome<o.income&&html`<p class="why-warn">${ic.info(14)}<span>Дохода может не хватить: после обязательных платежей ${rub(freeIncome)}, банк ждёт от ${rub(o.income)}</span></p>`}</article>`)
        :html`<div class="empty">${ftab==='sel'?'Вы ещё не выбрали банки — отметьте их галочкой в списке':'Банк не найден. Проверьте название'}</div>`}</div>
      ${rest>0&&html`<button class="more-btn" onClick=${()=>setPage(page+1)}>Ещё ${Math.min(per,rest)} ${plural(Math.min(per,rest),'предложение','предложения','предложений')}${rest>per?' из '+rest:''}${ic.chev(16)}</button>`}
      ${ftab!=='sel'&&unfit.length>0&&html`<div class="unfit"><div class="row" style=${{gap:'8px'}}><h3 class="bm-h">Не подошли под параметры</h3><span class="badge num">${unfit.length}</span></div>
        <p class="desc" style=${{margin:'-4px 0 0',fontSize:'13px'}}>Измените параметры сделки, чтобы эти банки появились в подборе</p>
        <div>${unfitShown.map(o=>html`<article class="bank dis" key=${o.name} aria-disabled="true">
          <div class="bank-id"><span class="avatar">${o.ini}</span><div><b>${o.name}</b><small>${s.program}</small></div></div>
          <div class="bank-act" aria-hidden="true"><span class="btn outline s">Подробнее</span></div>
          <div class="metrics num">
            <div class="metric"><span>Ставка</span><b>${pct(o.rate)}</b></div>
            <div class="metric"><span>Платёж в месяц</span><b>${rub(o.pay)}</b></div>
            <div class="metric"><span>Рекомендуемый доход</span><b>${rub(o.income)}</b></div></div>
          <p class="why">${ic.info(14)}<span>Укажите ${o.why.join(', ')}</span></p></article>`)}</div>
        ${unfit.length>3&&html`<button class="more-btn" onClick=${()=>setUnfitOpen(!unfitOpen)}>${unfitOpen?'Свернуть':'Ещё '+(unfit.length-3)+' '+plural(unfit.length-3,'банк','банка','банков')}<span class=${'cp-chev'+(unfitOpen?' up':'')}>${ic.chev(16)}</span></button>`}
      </div>`}
    </section></div>
    <aside class="side"><${PickedBanks} onRemove=${toggleSel}/></aside></div><${ExpertTab}/>
  </main>
  <${BottomBar}
    alert=${needBanks&&html`<${Alert} type="warning" title="Сначала выберите банки">Отметьте галочкой хотя бы один банк в списке — так мы поймём, кому отправить предложение и анкету клиента<//>`}
    secondary="Отправить предложение на почту" onSecondary=${()=>goNext(()=>setModal('offer'))}
    primary="Продолжить" onPrimary=${()=>goNext(()=>{app.markDone('podbor');app.setMainA(o=>clientToAnketa(s,o));const nx=app.flatSteps().find(x=>!app.doneOf(x.pid,x.k));
      /* все анкеты заполнены (например, добавляем банк к уже отправленной заявке) — сразу на подписание и отправку */
      if(!nx){if(sent.length)say('Анкеты уже заполнены — выберите получателей в новом банке и отправьте');return go('signing')}
      if(nx.pid!==app.who)app.switchTo(nx.pid,nx.k);go(nx.k)})}/>
  ${modal==='domrf'&&html`<${DomrfModal} initial=${s.domrf} onClose=${()=>setModal(null)} onApply=${d=>{set({domrf:d,subsidyOn:true});setModal(null);say('Условия ДОМ.РФ применены')}}/>`}
  ${modal==='offer'&&html`<${OfferModal} onClose=${()=>setModal(null)}/>`}
  ${bankInfo&&html`<${BankModal} name=${bankInfo} onClose=${()=>setBankInfo(null)} onToggle=${toggleSel}/>`}`;
}

/* ---------- Прескоринг: телефон + паспорт → кредитный рейтинг ---------- */
/* Диапазоны рейтинга — по внутренней методике */
const scoreLvl=s=>s>=979?['Очень высокий','top']:s>=861?['Высокий','ok']:s>=633?['Средний','mid']:['Низкий','low'];
const CO_DEMO=[['Иванова Мария Сергеевна',744,'fine'],['Петров Олег Андреевич',655,'ok'],['Смирнова Анна Викторовна',880,'ok']];
/* Отчёт БКИ по участнику: разделы и строки [название, значение, ok|mid] */
const psReport=kind=>{const fine=kind==='fine';return [
  ['Общие сведения',[['Банкротство','Нет','ok'],['Дееспособность','Да','ok'],['Судебные споры и обязательства','Нет','ok']]],
  ['Кредитная нагрузка',[['Действующие кредиты','Есть','ok'],['Количество кредитов',fine?'1–2':'3–4','ok'],['Сумма кредитов',fine?'до 50 000 ₽':'50 000–100 000 ₽','ok'],['Среднемесячный платёж','1–10 000 ₽ / мес','ok'],['Кредиты в качестве поручителя','Нет','ok']]],
  ['Риски и просрочки',[['Просрочки','Нет','ok'],['Активные просрочки','Нет','ok'],['Сумма просрочки','0 ₽','ok'],['Безнадёжная задолженность / взыскание','Нет','ok']]],
  ['Структура кредитов',[['Кредитная карта','Открытая без просрочки','ok'],['Другой кредит',fine?'Нет':'Открытый без просрочки','ok']]],
  ['Кредитная активность',[['Запросы за 7 дней','0','ok'],['Запросы за 14 дней','1','ok'],['Запросы за 30 дней',fine?'4':'2',fine?'mid':'ok'],['Всего запросов',fine?'9':'12','ok']]],
  ['Исполнительные производства',[['Результат проверки',fine?'1 штраф ГИБДД до 10 000 ₽ — допустимо':'Не найдено',fine?'mid':'ok']]]]};
const psFlags=rep=>rep.flatMap(([,rows])=>rows).filter(r=>r[2]!=='ok');
/* Короткая сводка — 6 ключевых сигналов вместо всего отчёта */
const psKey=rep=>{const all=Object.fromEntries(rep.flatMap(([,rows])=>rows).map(r=>[r[0],r]));
  return [['Банкротство',all['Банкротство']],['Дееспособность',all['Дееспособность']],['Суды',all['Судебные споры и обязательства']],['Просрочки',all['Активные просрочки']],['Исп. производства',all['Результат проверки']],['Запросы за 30 дней',all['Запросы за 30 дней']]]
    .map(([t,r])=>[t,t==='Исп. производства'?(r[2]==='ok'?'Нет':'Штраф ГИБДД'):r[1],r[2]])};
const pplOf=ps=>ps?ps.people:[];
/* Форма прескоринга по API подрядчика: скан паспорта (PDF/JPG до 10 МБ) распознаётся в те же пять полей, их можно ввести и вручную */
const PS_EMPTY={last:'',first:'',middle:'',series:'',number:'',docs:[],recog:'idle',auto:{}};
const PS_FIELDS=[['last','Фамилия','фамилию'],['first','Имя','имя'],['middle','Отчество','отчество']];
const psFromPassport=(src=PASSPORT_DATA)=>{const [last,first,middle]=src.fio.split(' ');const [ser,num]=src.passNum.split(' ');return {last,first,middle,series:MASKS.passSer(ser),number:num}};
function psCheck(v){const e={};
  for(const [k,,acc] of PS_FIELDS){const t=v[k].trim();if(!t)e[k]='Укажите '+acc;else if(!/^[А-Яа-яЁё]+(-[А-Яа-яЁё]+)?$/.test(t))e[k]='Только русские буквы, как в паспорте'}
  if(digits(v.series).length!==4)e.series='Серия — 4 цифры';
  if(digits(v.number).length!==6)e.number='Номер — 6 цифр';
  return e}
function PsForm({v,setV,errs,setErrs,idp='',title,onRemove,src}){
  const set=(k,val)=>{setV(o=>({...o,[k]:val,auto:{...o.auto,[k]:false}}));setErrs(o=>({...o,[k]:''}))};
  const onFiles=fs=>{const f=fs[0];if(!f)return;
    if(!/\.(pdf|jpe?g)$/i.test(f.name)){setErrs(o=>({...o,docs:'Нужен файл PDF или JPG'}));return}
    if(f.size>10*1048576){setErrs(o=>({...o,docs:'Файл больше 10 МБ — сожмите его или отсканируйте заново'}));return}
    setErrs(o=>({...o,docs:''}));setV(o=>({...o,docs:[fileObj(f)],recog:'busy'}));
    /* демо: очень маленький файл считаем нечитаемым сканом */
    setTimeout(()=>{if(f.size<20*1024){setV(o=>({...o,recog:'fail'}));return}
      const d=psFromPassport(src);setV(o=>({...o,...d,recog:'done',auto:{last:true,first:true,middle:true,series:true,number:true}}));
      setErrs({})},1200)};
  return html`<div class=${'stack'+(title?' ps-person':'')}>
    ${title&&html`<div class="ps-person-h"><h3>${title}</h3>${onRemove&&html`<button class="part-x" aria-label="Убрать участника" onClick=${onRemove}>${ic.x(16)}</button>`}</div>`}
    <div class="stack" style=${{gap:'12px'}}>
      <${UploadZone} id=${'ps-pass'+idp} title="Скан паспорта РФ · разворот с фото" limits="PDF или JPG до 10 МБ" error=${errs.docs} onFiles=${onFiles}/>
      ${v.docs.map(f=>html`<${FileItem} f=${f} onRemove=${()=>setV(o=>({...o,docs:[],recog:'idle',auto:{}}))}/>`)}
      ${v.recog==='busy'&&html`<div class="ps-recog"><span class="spinner sm"></span>Распознаём паспорт — подставим данные в поля ниже</div>`}
      ${v.recog==='fail'&&html`<${Alert} type="warning" title="Не удалось распознать паспорт">Заполните поля вручную или загрузите более чёткий скан<//>`}
    </div>
    <p class="hint" style=${{margin:0}}>${v.recog==='done'?'Данные подставлены из скана — сверьте их с паспортом':'Загрузите скан или заполните поля вручную — все поля обязательны'}</p>
    <div class="ps-grid">
      ${PS_FIELDS.map(([k,l])=>html`<${Field} id=${'ps-'+k+idp} label=${l} mask="name" value=${v[k]} onChange=${x=>set(k,x)} error=${errs[k]}/>`)}
      <${Field} id=${'ps-series'+idp} label="Серия" mask="passSer" inputMode="numeric" value=${v.series} onChange=${x=>set('series',x)} error=${errs.series} helper="4 цифры"/>
      <${Field} id=${'ps-number'+idp} label="Номер" mask="passNo" inputMode="numeric" value=${v.number} onChange=${x=>set('number',x)} error=${errs.number} helper="6 цифр"/>
    </div>
  </div>`;
}
function PsResult({p,i}){
  const lv=scoreLvl(p.score); const [full,setFull]=useState(false);
  return html`<div class="ps-res">
    <div class="ps-score"><div class="ps-num"><b class=${'sc-'+lv[1]}>${p.score}</b><span>из 999</span></div>
      <div class="ps-meta"><div class="row" style=${{gap:'8px'}}><b style=${{fontSize:'15px'}}>${p.name}</b><span class="desc" style=${{fontSize:'12px'}}>${p.role||(i===0?'Заёмщик':'Созаёмщик')}</span></div>
        <span class=${'lvl '+lv[1]}>${lv[0]} рейтинг</span>
        <div class="ps-scale"><i style=${{left:(p.score/999*100)+'%'}}></i></div>
        <div class="ps-ticks">${[1,633,861,979].map((v,k)=>html`<span style=${{left:(v/999*100)+'%',transform:k===0?'none':k===3?'translateX(-100%)':'translateX(-50%)'}}>${v}</span>`)}</div></div></div>
    <div class="ps-key">${psKey(p.report).map(([t,v,k])=>html`<div class=${'ps-k '+k}><span>${t}</span><b>${k==='ok'?ic.check(12):ic.info(12)}${v}</b></div>`)}</div>
    <button class="ps-full-btn" onClick=${()=>setFull(!full)} aria-expanded=${full}>Полный отчёт БКИ<span class=${'cp-chev'+(full?' up':'')}>${ic.chev(16)}</span></button>
    ${full&&html`<div class="ps-full">${p.report.map(([h,rows])=>html`<div class="ps-sec"><h5>${h}</h5><dl>${rows.map(([t,v,k])=>html`<dt>${t}</dt><dd class=${k}>${v}</dd>`)}</dl></div>`)}</div>`}
  </div>`;
}
/* ---------- PDF-отчёт для клиента: рендерим страницу A4 в canvas и собираем PDF ---------- */
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.appendChild(s)});
async function ensurePdfLibs(){
  if(!window.html2canvas)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
  if(!window.jspdf)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function psReportHtml(r,dealId){
  const col={low:'#c34455',mid:'#946319',ok:'#26795d',top:'#0c2ad0'};
  return `<div class="pdf-page">
    <div class="pdf-h"><div><div class="pdf-logo">сделка.рф</div><div class="pdf-sub">Отчёт по прескорингу · заявка № ${dealId}</div></div><div class="pdf-date">${esc(r.date)}</div></div>
    ${r.people.map((p,i)=>{const lv=scoreLvl(p.score);return `<div class="pdf-person">
      <div class="pdf-ph"><div><div class="pdf-name">${esc(p.name)}</div><div class="pdf-role">${p.role||(i===0?'Заёмщик':'Созаёмщик')}</div></div>
        <div class="pdf-score" style="color:${col[lv[1]]}"><b>${p.score}</b><span>из 999 · ${lv[0].toLowerCase()} рейтинг</span></div></div>
      <div class="pdf-grid">${p.report.map(([h,rows])=>`<div class="pdf-sec"><h5>${esc(h)}</h5>${rows.map(([t,v,k])=>`<div class="pdf-row"><span>${esc(t)}</span><b${k!=='ok'?' style="color:#946319"':''}>${esc(v)}</b></div>`).join('')}</div>`).join('')}</div></div>`}).join('')}
    <p class="pdf-note">Предварительная оценка по данным бюро кредитных историй. Не является решением банка и офертой. Окончательные условия определяет банк после рассмотрения заявки</p>
  </div>`;
}
async function makePrescorePdf(r,dealId){
  await ensurePdfLibs();
  const host=document.createElement('div');host.className='pdf-host';host.innerHTML=psReportHtml(r,dealId);document.body.appendChild(host);
  try{
    /* каждый блок рендерим отдельно, чтобы разрыв страницы не резал участника пополам */
    const blocks=[...host.firstElementChild.children];
    const {jsPDF}=window.jspdf; const pdf=new jsPDF({unit:'mm',format:'a4'});
    const W=210,H=297,M=14,CW=W-2*M; let y=M;
    for(const el of blocks){
      const c=await window.html2canvas(el,{scale:2,backgroundColor:'#ffffff'});
      const h=c.height*CW/c.width;
      if(y+h>H-M&&y>M){pdf.addPage();y=M}
      pdf.addImage(c.toDataURL('image/jpeg',0.92),'JPEG',M,y,CW,h);y+=h+4;
    }
    return pdf.output('blob');
  } finally{host.remove()}
}
async function savePdf(blob,filename){
  const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;
  if(dl){await dl.save({filename,data:blob});return 'saved'}
  /* вне claude.ai (офлайн-файл) — обычное скачивание */
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);return 'saved';
}
function PrescoreModal({onClose,standalone}){
  const app0=useApp(); const [lp,setLp]=useState(null);
  /* standalone — проверка клиента из листинга, вне заявки: результат живёт только в этом окне */
  const prescore=standalone?lp:app0.prescore, setPrescore=standalone?setLp:app0.setPrescore;
  const {a:a0,setA,files,setFiles,co,setCo,client,say,calc,dealId}=app0; const a=standalone?DEFAULT_ANKETA:a0;
  const [pdfBusy,setPdfBusy]=useState(false);
  const downloadPdf=async()=>{setPdfBusy(true);try{const blob=await makePrescorePdf(prescore,dealId);await savePdf(blob,`Прескоринг · заявка ${dealId}.pdf`);say('PDF-отчёт готов — его можно распечатать или отправить клиенту')}catch(e){const c=e&&e.code;say(c==='declined'?'Сохранение отменено':c==='rate_limited'?'Подождите — окно сохранения уже открыто':e&&e.message==='load'?'Не удалось загрузить модуль PDF — проверьте интернет':'Не получилось сформировать PDF')}finally{setPdfBusy(false)}};
  const app=useApp();
  /* участники прескоринга: заёмщик и до 3 созаёмщиков. Заёмщик — из анкеты, если паспорт уже распознан; созаёмщики заявки — по именам */
  const split=n=>{const [last='',first='',middle='']=(n||'').split(' ');return {last,first,middle}};
  const initPpl=()=>{const prev=prescore?prescore.people:[];
    const main={...PS_EMPTY,pid:'main',...(a.fio&&digits(a.passNum).length===10?psFromPassport({fio:a.fio,passNum:a.passNum}):{})};
    const cos=(standalone?[]:app.parts).filter(p=>p.id!=='main').map(p=>{const x=app.partOf(p.id);return {...PS_EMPTY,pid:p.id,...split(x.name),...(x.a.passNum?(([s1,n1])=>({series:MASKS.passSer(s1||''),number:n1||''}))(x.a.passNum.split(' ')):{})}});
    return [main,...cos].map(p=>{const d=prev.find(x=>x.pid===p.pid);return d?{...p,...d.form,score:d.score,report:d.report,checks:d.checks,name:d.name}:p})};
  const [phase,setPhase]=useState(prescore?'result':'form');
  const [ppl,setPpl]=useState(initPpl);
  const [errs,setErrs]=useState({});
  const done=p=>p.score!=null;
  const setV=pid=>fn=>setPpl(o=>o.map(p=>p.pid===pid?(typeof fn==='function'?fn(p):fn):p));
  const setE=pid=>fn=>setErrs(o=>({...o,[pid]:typeof fn==='function'?fn(o[pid]||{}):fn}));
  const roleOf=i=>i===0?'Заёмщик':'Созаёмщик'+(ppl.length>2?' '+i:'');
  const add=()=>{if(ppl.length>=4){say('В прескоринге — до 4 участников');return}setPpl(o=>[...o,{...PS_EMPTY,pid:'c'+Date.now()}]);setPhase('form')};
  const fresh=ppl.filter(p=>!done(p));
  const newClient=()=>{setPrescore(null);setPpl([{...PS_EMPTY,pid:'new-'+Date.now()}]);setErrs({});setPhase('form')};
  const run=()=>{const e={};fresh.forEach(p=>{const x=psCheck(p);if(Object.values(x).some(Boolean))e[p.pid]=x});setErrs(e);
    if(Object.keys(e).length){setTimeout(()=>{const el=document.querySelector('.modal .err,.modal .err-text');el&&el.scrollIntoView({block:'center',behavior:'smooth'})},30);return}
    setPhase('loading');
    setTimeout(()=>{const total=calc.offers.length;let ci=0;
      const people=ppl.map((p,i)=>{const name=[p.last,p.first,p.middle].map(x=>x.trim()).join(' ');
        const form={last:p.last,first:p.first,middle:p.middle,series:p.series,number:p.number,docs:p.docs};
        if(done(p))return {pid:p.pid,name,role:roleOf(i),score:p.score,report:p.report,checks:p.checks,form};
        const d=i===0?['',902,'ok']:CO_DEMO[ci++%CO_DEMO.length];const rep=psReport(d[2]);
        return {pid:p.pid,name,role:roleOf(i),passport:digits(p.series)+' '+digits(p.number),score:d[1],report:rep,checks:psFlags(rep),form}});
      const minS=Math.min(...people.map(p=>p.score));
      setPrescore({people,score:people[0].score,banks:Math.round(total*(minS>=861?0.8:minS>=633?0.6:0.25)),total,date:new Date().toLocaleDateString('ru-RU')});
      setPpl(o=>o.map(p=>{const d=people.find(x=>x.pid===p.pid);return {...p,score:d.score,report:d.report,checks:d.checks}}));
      setPhase('result')},1600)};
  /* «Продолжить»: переносим ФИО, паспорт и скан в анкеты — заёмщику и созаёмщикам (новых добавляем в «Участники заявки») */
  const toAnketa=()=>{const r=prescore;if(!r){onClose();return}
    r.people.forEach((p,i)=>{const f=p.form, fio=p.name, passNum=digits(f.series)+' '+digits(f.number), docs=(f.docs||[]).map(d=>({...d,from:'prescore'}));
      if(i===0){app.setMainA(o=>docs.length&&!o.recognized?{...o,...PASSPORT_DATA,fio,passNum,recognized:true,fromPrescore:true}:({...o,fio:o.fio||fio,passNum:o.passNum||passNum}));if(docs.length)setFiles(o=>o.passport.length?o:{...o,passport:docs});return}
      if(p.pid!=='spouse'&&!app.co.some(c=>c.id===p.pid))setCo(o=>[...o,{id:p.pid,name:fio}]);
      app.setCoA(m=>{const e=m[p.pid]||{a:{...DEFAULT_ANKETA},files:{passport:[],snils:[]},done:{}};
        return {...m,[p.pid]:{...e,a:docs.length&&!e.a.recognized?{...e.a,...CO_PASSPORT,fio,passNum,recognized:true,fromPrescore:true}:{...e.a,fio:e.a.fio||fio,passNum:e.a.passNum||passNum},files:e.files.passport.length||!docs.length?e.files:{...e.files,passport:docs}}}})});
    onClose();say(r.people.length>1?'Данные участников перенесены в анкету — проверьте их на шаге «Персональные данные»':'Данные заёмщика перенесены в анкету')};
  const r=prescore;
  /* «Перейти в заявку» из листинга: один клиент — сразу заёмщик; несколько — сначала выбираем, кто заёмщик */
  const [mainPid,setMainPid]=useState(null);
  const toApp=()=>{if(r.people.length>1){setMainPid(r.people[0].pid);setPhase('roles');return}app.startFromPrescore(r,r.people);onClose()};
  return html`<${ModalShell} wide title=${phase==='roles'?'Кто заёмщик?':'Прескоринг'} sub=${phase==='roles'?'Остальные участники станут созаёмщиками':phase==='result'?'Оценка по данным БКИ от '+r.date+(standalone?'':' · получена при оформлении сделки на платформе'):null} onClose=${onClose}>
    ${phase==='form'&&html`<div class="stack">
      ${ppl.some(done)&&html`<p class="hint" style=${{margin:0}}>Проверенных участников заново не запрашиваем — бюро проверит только новых</p>`}
      ${ppl.map((p,i)=>done(p)?html`<div class="ps-done" key=${p.pid}><span class="avatar">${initials([p.last,p.first].join(' '))}</span>
          <div class="ps-done-t"><b>${[p.last,p.first,p.middle].join(' ')}</b><span>${roleOf(i)} · проверен</span></div>
          <span class=${'badge '+(p.score>=861?'success':p.score>=633?'':'warning')}>${p.score}</span></div>`
        :html`<${PsForm} key=${p.pid} idp=${'-'+i} title=${ppl.length>1?roleOf(i):null} v=${p} setV=${setV(p.pid)} errs=${errs[p.pid]||{}} setErrs=${setE(p.pid)}
            src=${i===0?PASSPORT_DATA:CO_PASSPORT} onRemove=${i>0?()=>{setPpl(o=>o.filter(x=>x.pid!==p.pid));setErrs(o=>{const n={...o};delete n[p.pid];return n})}:null}/>`)}
      ${ppl.length<4&&html`<button class="ps-add-btn" onClick=${add}>${ic.plus(16)}<b>Добавить созаёмщика</b><span>можно ещё ${4-ppl.length}, всего до 4 участников</span></button>`}
    </div>
    <div class="modal-act"><button class="btn outline" onClick=${()=>r&&ppl.some(done)?setPhase('result'):onClose()}>${r&&ppl.some(done)?'Назад к результату':'Отмена'}</button>
      <button class="btn primary" disabled=${!fresh.length||fresh.some(p=>p.recog==='busy')} onClick=${run}>${ppl.some(done)?(fresh.length>1?'Проверить '+fresh.length+' новых участников':'Проверить нового участника'):ppl.length>1?'Запустить прескоринг · '+ppl.length+' участника':'Запустить прескоринг'}</button></div>`}
    ${phase==='loading'&&html`<div class="ps-load"><span class="spinner"></span><b>Запрашиваем кредитную историю</b><span class="desc">Обычно это занимает несколько секунд</span></div>`}
    ${phase==='result'&&html`<div class="stack">
      ${r.people.map((p,i)=>html`<${PsResult} key=${p.pid} p=${p} i=${i}/>`)}
      <div class="ps-reco">${r.people.length>1?'С учётом всех участников — ':''}${(m=>m>=861?'высокая':m>=633?'хорошая':'низкая')(Math.min(...r.people.map(p=>p.score)))} вероятность одобрения в ${r.banks??Math.round(calc.offers.length*(Math.min(...r.people.map(p=>p.score))>=861?0.8:Math.min(...r.people.map(p=>p.score))>=633?0.6:0.25))} из ${r.total??calc.offers.length} банков подборки</div>
    </div>
    <div class="modal-act"><button class="btn outline" style=${{marginRight:'auto'}} disabled=${pdfBusy} onClick=${downloadPdf}>${pdfBusy?html`<span class="spinner sm"></span>Готовим PDF`:html`${ic.download(16)}PDF для клиента`}</button>
      ${standalone?html`<button class="btn outline" onClick=${newClient}>Проверить нового клиента</button>
        <button class="btn primary" onClick=${toApp}>Перейти в заявку</button>`
      :html`<button class="btn primary" onClick=${onClose}>Закрыть</button>`}</div>`}
    ${phase==='roles'&&html`<${BorrowerPick} inline people=${r.people} value=${mainPid} onChange=${setMainPid} onBack=${()=>setPhase('result')}
      onDone=${()=>{const m=r.people.find(p=>p.pid===mainPid);app.startFromPrescore(r,[m,...r.people.filter(p=>p.pid!==mainPid)]);onClose()}}/>`}
  <//>`;
}
/* Карточка банка из списка предложений. Значения — демо, детерминированы от позиции банка */
/* Лимиты банка (демо): максимальный срок, сумма и минимальный взнос. Несколько банков специально строже — чтобы было видно блок «Не подошли» */
const bankLimits=(i,program)=>{const progMin=/Семейная|IT|Военная/.test(program)?20:10;
  const k=i<12?i:0;return {term:[30,30,15,30,25,30,30,14,30,30,30,30][k],sum:[100,60,80,50,60,100,80,60,5,100,60,80][k]*1e6,down:Math.max(progMin,[10,15,20,10,15,50,10,20,15,10,15,20][k])}};
const bankFit=(lim,{term,loan,downPct})=>{const r=[];
  if(term>lim.term)r.push(`срок кредита до ${years(lim.term)}`);
  if(loan>lim.sum)r.push(`сумму кредита до ${rub(lim.sum)}`);
  if(downPct<lim.down)r.push(`первый взнос от ${String(lim.down).replace('.',',')}%`);
  return r};
function BankModal({name,onClose,onToggle}){
  const {calc,f,selected,say}=useApp(); const o=calc.offers.find(x=>x.name===name); const idx=calc.offers.indexOf(o);
  const lim=bankLimits(BANKS.findIndex(b=>b[0]===name),f.program); const minDown=String(lim.down).replace('.',',');
  const psk=[o.rate+0.9,o.rate+3.1].map(v=>v.toFixed(2).replace('.',','));
  const maxSum=lim.sum, maxTerm=lim.term;
  const ageMax=[70,75,75,85][idx%4];
  const sel=selected.has(name);
  const reqs=[`Возраст от 21 года до ${ageMax} лет на момент погашения`,'Гражданство РФ',`Стаж на текущем месте от ${[3,4,6][idx%3]} месяцев`,'Общий стаж от 1 года за последние 5 лет'];
  const docs=[['Для рассмотрения заявки',['Паспорт РФ','СНИЛС',f.program.includes('Семейная')?'Свидетельства о рождении детей':'Справка о доходах или выписка из СФР']],
    ['Для сделки',['Договор долевого участия или купли-продажи','Отчёт об оценке объекта','Выписка из ЕГРН']]];
  return html`<${ModalShell} wide title=${name} sub=${f.program+' · '+f.goal} onClose=${onClose}>
    <div class="bm-top num"><div><span>Расчётная ставка</span><b class=${calc.cut?'acc':''}>${pct(o.rate)}*</b></div>
      <div><span>Платёж в месяц · ${years(f.term)}</span><b>${rub(o.pay)}</b></div>
      <div><span>Сумма кредита</span><b>${rub(calc.loan)}</b></div>
      <div><span>Рекомендуемый доход</span><b>${rub(o.income)}</b></div></div>
    <p class="desc" style=${{fontSize:'12px',margin:'-8px 0 0'}}>* Окончательные условия банк определит после рассмотрения заявки</p>
    <div class="bm-grid num">
      <div><span>ПСК</span><b>${psk[0]}–${psk[1]}%</b></div><div><span>Первоначальный взнос</span><b>от ${minDown}%</b></div>
      <div><span>Максимальный срок</span><b>${years(maxTerm)}</b></div><div><span>Максимальная сумма</span><b>${rub(maxSum)}</b></div></div>
    <div class="bm-cols">
      <div class="stack" style=${{gap:'10px'}}><h3 class="bm-h">Требования к заёмщику</h3><ul class="bm-list">${reqs.map(r=>html`<li>${ic.check(14)}<span>${r}</span></li>`)}</ul></div>
      <div class="stack" style=${{gap:'10px'}}><h3 class="bm-h">Необходимые документы</h3>
        ${docs.map(([h,l])=>html`<div><h5 class="bm-sub">${h}</h5><ul class="bm-list docs">${l.map(d=>html`<li>${ic.file(14)}<span>${d}</span></li>`)}</ul></div>`)}</div></div>
    <div class="modal-act"><button class="btn outline" onClick=${onClose}>Закрыть</button>
      <button class=${'btn '+(sel?'outline':'primary')} onClick=${()=>{onToggle(name);say(sel?name+' убран из выбранных':name+' добавлен в выбранные');onClose()}}>${sel?'Убрать из выбранных':'Выбрать банк'}</button></div>
  <//>`;
}
/* «Кто заёмщик?» — когда в заявку идут несколько человек (из карточки сделки или из прескоринга): остальные станут созаёмщиками */
function BorrowerPick({people,value,onChange,onClose,onBack,backLabel='Назад',onDone,inline}){
  const body=html`<fieldset class="ps-roles" aria-label="Кто заёмщик?">
      ${people.map(p=>html`<label key=${p.pid} class=${'ps-role'+(value===p.pid?' on':'')}>
        <input type="radio" name="ps-main" checked=${value===p.pid} onChange=${()=>onChange(p.pid)}/>
        <span class="avatar">${initials(p.name)}</span>
        <span class="ps-role-t"><b>${p.name}</b><span>${value===p.pid?'Заёмщик':'Созаёмщик'}</span></span>
        ${p.score!=null&&html`<span class=${'badge '+(p.score>=861?'success':p.score>=633?'':'warning')}>${p.score}</span>`}</label>`)}
    </fieldset>
    <div class="modal-act"><button class="btn outline" onClick=${onBack}>${backLabel}</button><button class="btn primary" onClick=${onDone}>Создать заявку</button></div>`;
  return inline?body:html`<${ModalShell} title="Кто заёмщик?" sub="Остальные участники станут созаёмщиками" onClose=${onClose}>${body}<//>`;
}
function ModalShell({title,sub,onClose,children,wide}){
  useEffect(()=>{const k=e=>{if(e.key==='Escape')onClose()};document.addEventListener('keydown',k);return()=>document.removeEventListener('keydown',k)},[]);
  return html`<div class="overlay" onMouseDown=${e=>{if(e.target===e.currentTarget)onClose()}}>
    <div class=${'modal'+(wide?' wide':'')} role="dialog" aria-modal="true" aria-labelledby="mt">
      <div class="modal-h"><div><h2 id="mt">${title}</h2>${sub&&html`<p>${sub}</p>`}</div><button class="close" onClick=${onClose} aria-label="Закрыть">${ic.x(18)}</button></div>
      ${children}</div></div>`;
}
function DomrfModal({initial,onClose,onApply}){
  const [tab,setTab]=useState(initial?.tab||'project');
  const [obj,setObj]=useState(initial?.obj||'Объект не выбран');
  const [cut,setCut]=useState(initial?.tab==='cut'?initial.label:'Снижение на 1 п.п.');
  const [err,setErr]=useState('');
  useEffect(()=>setErr(''),[obj,tab]);
  const apply=()=>{ if(tab==='project'&&obj==='Объект не выбран'){setErr('Выберите объект — ДОМ.РФ считает субсидированную ставку для конкретного корпуса застройщика');return}
    if(tab==='project') onApply({tab,obj,cut:1.5,label:obj+', −1,5 п.п.'});
    else onApply({tab,cut:parseFloat(cut.match(/[\d,]+/)[0].replace(',','.')),label:cut});};
  return html`<${ModalShell} title="Условия ставки ДОМ.РФ" sub="Субсидированная ставка по программе застройщика" onClose=${onClose}>
    <div class="segtabs"><button class=${tab==='project'?'on':''} onClick=${()=>setTab('project')}>Проектное финансирование</button><button class=${tab==='cut'?'on':''} onClick=${()=>setTab('cut')}>Снижение ставки</button></div>
    ${tab==='project'?html`<${SelectField} label="Проект финансирования" value=${obj} items=${OBJECTS} onPick=${setObj} error=${err}/>`
      :html`<${SelectField} label="Размер снижения" value=${cut} items=${['Снижение на 0,5 п.п.','Снижение на 1 п.п.','Снижение на 2 п.п.','Снижение на 3 п.п.']} onPick=${setCut}/>`}
    <${Alert} title="Условия субсидии согласуются с застройщиком">Итоговая ставка пересчитается после выбора ${tab==='project'?'объекта':'размера снижения'}.<//>
    <div class="modal-act"><button class="btn outline" onClick=${onClose}>Отмена</button><button class="btn primary" onClick=${apply}>Применить условия</button></div><//>`;
}
const firstName=n=>{const p=(n||'').trim().split(/\s+/);return p.length>1?p[1]:''};
/* Иллюстрация письма: дом, ключ и монета в цветах бренда */
const HOUSE_ART=html`<svg class="l-art" viewBox="0 0 200 150" aria-hidden="true">
  <ellipse cx="100" cy="136" rx="84" ry="9" fill="#c3d3f7" opacity=".55"/>
  <circle cx="150" cy="38" r="26" fill="#ffffff"/>
  <path d="M46 70 100 28l54 42" fill="none" stroke="#0c2ad0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M58 66v66h84V66L100 36Z" fill="#ffffff" stroke="#0c2ad0" stroke-width="3" stroke-linejoin="round"/>
  <rect x="88" y="94" width="24" height="38" rx="4" fill="#0c2ad0"/>
  <circle cx="106" cy="114" r="2" fill="#ffffff"/>
  <rect x="68" y="78" width="16" height="16" rx="3" fill="#c3d3f7"/><rect x="116" y="78" width="16" height="16" rx="3" fill="#c3d3f7"/>
  <rect x="124" y="34" width="10" height="22" rx="2" fill="#0c2ad0"/>
  <g transform="rotate(-28 160 104)"><circle cx="160" cy="104" r="11" fill="none" stroke="#4e68de" stroke-width="5"/>
    <path d="M171 104h22M187 104v8M181 104v6" stroke="#4e68de" stroke-width="5" stroke-linecap="round"/></g>
  <circle cx="36" cy="112" r="16" fill="#0c2ad0"/><text x="36" y="118" text-anchor="middle" font-family="Geist,sans-serif" font-size="17" font-weight="700" fill="#ffffff">₽</text>
  <path d="M30 40v10M25 45h10M178 74v8M174 78h8" stroke="#4e68de" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;
function OfferModal({onClose}){
  const {client,setClient,calc,selected,f,say}=useApp();
  const v=useValidation(); const set=(k,val)=>{setClient(o=>({...o,[k]:val}));v.clear(k)};
  const banks=calc.offers.filter(o=>selected.has(o.name));
  const send=()=>{ if(v.run({name:client.name.trim().split(/\s+/).length<2?'Укажите фамилию и имя — так клиент поймёт, что предложение подготовлено для него':'',
      phone:digits(client.phone).length<11?'Номер нужен полностью, 11 цифр — по нему клиент получит ссылку на анкету':'',
      email:!emailOk(client.email)?'Проверьте почту: на этот адрес придёт предложение, ошибка в одной букве — и письмо не дойдёт':''})){onClose();say('Предложение отправлено на '+client.email)} };
  return html`<${ModalShell} wide title="Предложение для клиента" sub="Заполните контакты — клиент получит предварительный расчёт на почту" onClose=${onClose}>
    <div class="grid g2">
      <${Field} id="c-name" label="ФИО клиента" value=${client.name} placeholder="Фамилия, имя, отчество" mask="name" helper="Как в паспорте" error=${v.errs.name} onChange=${x=>set('name',x)}/>
      <${Field} id="c-phone" label="Мобильный телефон" value=${client.phone} placeholder="+7 (000) 000-00-00" inputMode="tel" mask="phone" helper="Для связи по заявке" error=${v.errs.phone} onChange=${x=>set('phone',x)}/>
      <${Field} id="c-mail" label="Электронная почта" value=${client.email} placeholder="name@example.com" inputMode="email" mask="email" helper="Сюда придёт предложение" error=${v.errs.email} onChange=${x=>set('email',x)}/>
    </div>
    <div class="mail-prev">
      <div class="mail-meta"><span class="cap">Так письмо увидит клиент</span>
        <div><span>Кому</span><b>${client.email||'почта клиента'}</b></div>
        <div><span>Тема</span><b>Ипотечное предложение по вашей заявке</b></div></div>
      <div class="mail-canvas"><article class="letter">
        <div class="l-top"><span class="l-logo">сделка.рф</span><small>Заявка № BD2A6E33 · ${new Date().toLocaleDateString('ru-RU')}</small></div>
        <div class="l-hero">
          <div class="tx"><h3>${firstName(client.name)?firstName(client.name)+', мы':'Мы'} подобрали для вас ипотеку</h3>
            <p>${f.program} · ${f.region}. Предварительный расчёт по ${banks.length} ${plural(banks.length,'банку','банкам','банкам')}. Чтобы брокер заполнил анкету и отправил её в банки, загрузите документы</p></div>
          ${HOUSE_ART}</div>
        <div class="l-params">
          <div><span>Стоимость</span><b>${rub(f.price)}</b></div><div><span>Взнос</span><b>${rub(f.down)}</b></div>
          <div><span>Кредит</span><b>${rub(calc.loan)}</b></div><div><span>Срок</span><b>${years(f.term)}</b></div></div>
        <div class="l-banks">${banks.map(b=>html`<div class="l-bank">
          <span class="avatar">${b.ini}</span>
          <div class="nm"><b>${b.name}</b><small>Доход от ${rub(b.income)}</small></div>
          <div class="rt"><b>${pct(b.rate)}*</b><small>${rub(b.pay)} / мес*</small></div></div>`)}</div>
        <div class="l-docs"><h4>Необходимые документы для заполнения ипотечной анкеты</h4>
          <ul>${[['Паспорт РФ','Разворот с фото и страница с регистрацией'],['СНИЛС','Лицевая сторона']].map(([t,d])=>html`<li><span class="ic">${ic.file(16)}</span><div><b>${t}</b><small>${d}</small></div></li>`)}</ul>
          <p>Анкету заполнять не нужно — это сделает ваш брокер по загруженным документам</p></div>
        <div class="l-cta"><a class="btn primary" href="#client" title="Откроется страница загрузки документов на сайте" onClick=${e=>{e.preventDefault();onClose();go('client')}}>Загрузить документы</a><small>Откроется страница на сайте сделка.рф · ссылка действует 14 дней</small></div>
        <div class="l-manager">
          <div class="who"><span class="avatar">ДС</span><div><small>Ваш персональный менеджер</small><b>Дмитрий Сорокин</b><small>Ипотечный брокер · ООО «Сделка.РФ»</small></div></div>
          <div class="contacts">
            <div>${ic.phone(16)}<span>+7 900 000-00-00</span></div>
            <div>${ic.mail(16)}<span>d.sorokin@sdelka.rf</span></div>
            <div>${ic.clock(16)}<span>Пн–Пт, 9:00–19:00 (МСК)</span></div>
          </div>
          <p>Ответим на вопросы по условиям банков и поможем с документами</p></div>
        <p class="l-foot">* Предварительный расчёт, не является публичной офертой. Окончательные условия определяет банк после рассмотрения анкеты</p>
      </article></div></div>
    <div class="modal-act" style=${{justifyContent:'flex-start'}}><button class="btn outline" onClick=${()=>say('PDF с предложением сформирован')}>Сохранить в PDF</button><button class="btn primary" onClick=${send}>Отправить предложение на почту</button></div><//>`;
}


/* ---------- 0.0 Ипотечные заявки ---------- */
const DEAL_STATUS={'Консультация':'neutral','Заполнение':'accent','Подписание':'accent','Отправлено в банки':'accent','Доработка':'warning','Одобрено':'success','Отказ':'error'};
const DEAL_TARGET={'Консультация':'podbor','Заполнение':'income','Подписание':'signing','Отправлено в банки':'status','Доработка':'status','Одобрено':'status','Отказ':'status'};
const DEALS0=[
  {id:1001,program:'Стандартная ипотека',name:'Алексей Морозов',co:[],org:'ООО «Сделка.РФ»',region:'Москва',banks:['ПСБ'],sum:3000000,term:25,created:'01.10.2026',updated:'05.10.2026',status:'Консультация',mine:true},
  {id:1002,program:'Семейная ипотека',name:'Марина Соколова',co:['Сергей Соколов'],org:'ООО «Сделка.ЦП»',region:'Екатеринбург',banks:['ДОМ.РФ','Совкомбанк'],sum:4200000,term:20,created:'02.10.2026',updated:'05.10.2026',status:'Заполнение',mine:false},
  {id:1003,program:'Стандартная ипотека',name:'Илья Волков',co:[],org:'ООО «Сделка.РФ»',region:'Тюмень',banks:['ПСБ','ВТБ'],sum:5600000,term:30,created:'03.10.2026',updated:'05.10.2026',status:'Доработка',mine:true,unread:true},
  {id:1004,program:'IT-ипотека',name:'Анна Лебедева',co:[],org:'ООО «Сделка.ЦП»',region:'Казань',banks:['ПСБ'],sum:2800000,term:15,created:'04.10.2026',updated:'05.10.2026',status:'Одобрено',mine:false},
  {id:1005,program:'Стандартная ипотека',name:'Павел Орлов',co:[],org:'ООО «Сделка.РФ»',region:'Санкт-Петербург',banks:['ВТБ'],sum:6400000,term:25,created:'05.10.2026',updated:'05.10.2026',status:'Отказ',mine:true},
  {id:1006,program:'Семейная ипотека',name:'Ольга Белова',co:['Дмитрий Белов'],org:'ООО «Сделка.ЦП»',region:'Москва',banks:['ДОМ.РФ'],sum:7100000,term:30,created:'06.10.2026',updated:'06.10.2026',status:'Подписание',mine:false},
  {id:1007,program:'Стандартная ипотека',name:'Иван Иванов',co:[],org:'ООО «Сделка.РФ»',region:'Тверь',banks:['Абсолют Банк','Уралсиб'],sum:6000000,term:25,created:'07.10.2026',updated:'08.10.2026',status:'Отправлено в банки',mine:true,unread:true},
  {id:1008,program:'Дальневосточная ипотека',name:'Екатерина Смирнова',co:[],org:'ООО «Сделка.РФ»',region:'Казань',banks:['Сбербанк'],sum:3500000,term:20,created:'12.09.2026',updated:'20.09.2026',status:'Одобрено',mine:true,archived:true},
];
const dnum=d=>{const m=/^(\d{2})\.(\d{2})\.(\d{4})$/.exec(d||'');return m?+(m[3]+m[2]+m[1]):null};
const allTxt=v=>v.startsWith('Все ')?'все':v;
const DF0={from:'',to:'',upFrom:'',upTo:'',region:'Все регионы',program:'Все программы',status:'Все статусы',bank:'Все банки',archive:false};
function Deals(){
  const {say,devJump}=useApp();
  const [deals,setDeals]=useState(DEALS0);
  const [q,setQ]=useState(''); const [mine,setMine]=useState(false); const [unread,setUnread]=useState(false);
  const [openP,setOpenP]=useState(null); const [df,setDf]=useState(DF0);
  const [draft,setDraft]=useState({}); const [rangeErr,setRangeErr]=useState('');
  const P=(id,trig,body,right)=>html`<${Anchor} id=${id} open=${openP} setOpen=${x=>{setOpenP(x);setRangeErr('')}} right=${right} trigger=${trig}>${body}<//>`;
  const pick=(k,items)=>html`<div class="pop"><${Menu} items=${items} value=${df[k]} onPick=${x=>{setF(k,x);setOpenP(null)}}/></div>`;
  const rangeTxt=(a,b)=>a&&b?`${a} – ${b}`:a?`с ${a}`:b?`по ${b}`:'любая';
  const openRange=(id,a,b,t)=>{setDraft({a:df[a],b:df[b]});t()};
  const rangePop=(title,a,b)=>html`<div class="pop form"><h4>${title}</h4>
      <div class="grid g2" style=${{gap:'8px'}}><${Field} id=${'r-'+a} label="С" value=${draft.a||''} placeholder="дд.мм.гггг" inputMode="numeric" mask="date" onChange=${x=>{setDraft(o=>({...o,a:x}));setRangeErr('')}}/>
        <${Field} id=${'r-'+b} label="По" value=${draft.b||''} placeholder="дд.мм.гггг" inputMode="numeric" mask="date" onChange=${x=>{setDraft(o=>({...o,b:x}));setRangeErr('')}}/></div>
      <${FieldError} text=${rangeErr}/>
      <button class="btn primary full" onClick=${()=>{const A=draft.a||'',B=draft.b||'';
        if((A&&A.length<10)||(B&&B.length<10)){setRangeErr('Введите дату полностью — дд.мм.гггг');return}
        if(A&&B&&dnum(A)>dnum(B)){setRangeErr('Дата «с» должна быть раньше даты «по»');return}
        setDf(o=>({...o,[a]:A,[b]:B}));setOpenP(null)}}>Применить</button></div>`;
  const setF=(k,val)=>setDf(o=>({...o,[k]:val}));
  const nFilters=Object.keys(DF0).filter(k=>df[k]!==DF0[k]).length;
  const regions=['Все регионы',...[...new Set(DEALS0.map(d=>d.region))].sort()];
  const banks=['Все банки',...[...new Set(DEALS0.flatMap(d=>d.banks))].sort()];
  const inRange=(d,a,b)=>{const x=dnum(d),f=dnum(a),t=dnum(b);return (f==null||x>=f)&&(t==null||x<=t)};
  const list=deals.filter(d=>(df.archive||!d.archived)
    &&(!q.trim()||[d.name,...d.co,String(d.id)].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
    &&(!mine||d.mine)&&(!unread||d.unread)
    &&(df.region==='Все регионы'||d.region===df.region)&&(df.program==='Все программы'||d.program===df.program)&&(df.status==='Все статусы'||d.status===df.status)
    &&(df.bank==='Все банки'||d.banks.includes(df.bank))
    &&inRange(d.created,df.from,df.to)&&inRange(d.updated,df.upFrom,df.upTo));
  const unreadN=deals.filter(d=>d.unread&&!d.archived).length;
  const total=deals.filter(d=>!d.archived).length;
  const open=d=>{setDeals(o=>o.map(x=>x.id===d.id?{...x,unread:false}:x));devJump(DEAL_TARGET[d.status])};
  const toArchive=d=>{setDeals(o=>o.map(x=>x.id===d.id?{...x,archived:!x.archived}:x));say(d.archived?`Заявка № ${d.id} возвращена из архива`:`Заявка № ${d.id} перенесена в архив`)};
  const reset=()=>{setDf(DF0);setQ('');setMine(false);setUnread(false)};
  const newDeal=()=>go('podbor');
  return html`<${AppHeader}/>
  <main class="wrap">
    <section class="card deals">
      <div class="row" style=${{justifyContent:'space-between'}}><div><h2>Ипотечные заявки</h2><p class="desc">Клиенты, заявки и ответы банков</p></div>
        <${Badge} tone="accent">${total} ${plural(total,'заявка','заявки','заявок')}<//></div>
      <div class="deals-bar">
        <label class="search" for="dq">${ic.search(18)}<input id="dq" placeholder="Заёмщик, созаёмщик или номер заявки" value=${q} onInput=${e=>setQ(e.target.value)}/></label>
        <${Checkbox} showLabel checked=${mine} onChange=${setMine} label="Созданные мной"/>
        <${Checkbox} showLabel checked=${unread} onChange=${setUnread} label=${html`Только непрочитанные <span class="unread-n">${unreadN}</span>`}/>
        <${Checkbox} showLabel checked=${df.archive} onChange=${x=>setF('archive',x)} label="Показывать архив"/>
      </div>
      <div class="chips" style=${{marginTop:0}}>
        ${P('region',(o,t)=>html`<${Chip} label="Регион:" value=${allTxt(df.region)} open=${o} onClick=${t}/>`,pick('region',regions))}
        ${P('program',(o,t)=>html`<${Chip} label="Программа:" value=${allTxt(df.program)} open=${o} onClick=${t}/>`,pick('program',['Все программы','Стандартная ипотека','Семейная ипотека','IT-ипотека','Дальневосточная ипотека']))}
        ${P('status',(o,t)=>html`<${Chip} label="Статус:" value=${allTxt(df.status)} open=${o} onClick=${t}/>`,pick('status',['Все статусы',...Object.keys(DEAL_STATUS)]))}
        ${P('bank',(o,t)=>html`<${Chip} label="Банк:" value=${allTxt(df.bank)} open=${o} onClick=${t}/>`,pick('bank',banks))}
        ${P('created',(o,t)=>html`<${Chip} label="Создана:" value=${rangeTxt(df.from,df.to)} open=${o} onClick=${()=>openRange('created','from','to',t)}/>`,rangePop('Дата создания','from','to'))}
        ${P('updated',(o,t)=>html`<${Chip} label="Статус обновлён:" value=${rangeTxt(df.upFrom,df.upTo)} open=${o} onClick=${()=>openRange('updated','upFrom','upTo',t)}/>`,rangePop('Дата обновления статуса','upFrom','upTo'),true)}
        <button class="ghost-link" onClick=${()=>{setDf(DF0);setOpenP(null);say('Фильтры сброшены')}}>${ic.reset(16)}Сброс фильтров</button>
      </div>
      ${list.length?html`<div class="table-wrap"><table class="deals-t">
        <thead><tr><th>Заёмщик и созаёмщики</th><th>Регион</th><th>Банки</th><th>Сумма и срок</th><th>№ заявки</th><th>Создана</th><th>Обновлён статус</th><th>Статус</th><th><span class="sr">Действия</span></th></tr></thead>
        <tbody>${[...list.filter(d=>!d.archived),...(list.some(d=>d.archived)?[{group:1}]:[]),...list.filter(d=>d.archived)].map(d=>d.group?html`<tr class="arch-head"><td colspan="9">${ic.archive(16)} Архив · ${list.filter(x=>x.archived).length}</td></tr>`:html`<tr class=${(d.unread?'unread':'')+(d.archived?' arch':'')} onClick=${()=>open(d)}>
          <td><button class="deal-name" onClick=${e=>{e.stopPropagation();open(d)}}>${d.unread&&html`<span class="mail-ic" title="Есть новое сообщение от банка">${ic.mail(16)}</span>`}<b>${d.name}</b>${ic.arrowR(14)}</button>
            ${d.co.map(c=>html`<small>${c}</small>`)}<small>${d.org}</small></td>
          <td>${d.region}</td>
          <td>${d.banks.map(b=>html`<div>${b}</div>`)}</td>
          <td class="num"><b>${rub(d.sum)}</b><small>на ${years(d.term)}</small></td>
          <td class="num">${d.id}</td><td class="num">${d.created}</td><td class="num">${d.updated}</td>
          <td><${Badge} tone=${d.archived?'neutral':DEAL_STATUS[d.status]}>${d.status}<//></td>
          <td><button class=${'icon-btn'+(d.archived?' restore':'')} aria-label=${d.archived?'Вернуть из архива':'В архив'} title=${d.archived?'Вернуть из архива':'В архив'} onClick=${e=>{e.stopPropagation();toArchive(d)}}>${d.archived?ic.unarchive(18):ic.archive(18)}</button></td>
        </tr>`)}</tbody></table></div>`
      :html`<div class="empty"><span class="icon-tile">${ic.search(22)}</span><h3>Ничего не нашли</h3><p class="desc">Попробуйте изменить запрос или сбросить фильтры</p><button class="btn outline" onClick=${reset}>Сбросить всё</button></div>`}
    </section>
  </main>
  <${BottomBar} left=${`Показано ${list.length} из ${total}${df.archive?' + архив':''}`} primary="Создать заявку" onPrimary=${newDeal}/>`;
}


/* ---------- 0.1 Заявления на ипотеку (наш листинг на нашей библиотеке) ---------- */
/* Статусная модель заявления: Заполнение → На рассмотрении → Одобрено / Отказ / Доработать.
   Подбор условий, анкета и подписание — всё «Заполнение»; этап нужен только чтобы открыть нужный экран */
const APP_STATUS={'Заполнение':'neutral','На рассмотрении':'accent','Одобрено':'success','Отказ':'error','Доработать':'warning'};
const STAGE_TARGET={'Подбор условий':'podbor','Анкета':'personal','Подписание':'signing'};
const BANK_ST={sent:['На рассмотрении','accent'],review:['На рассмотрении','accent'],rework:['Доработать','warning'],ok:['Одобрено','success'],no:['Отказ','error']};
const APPS0=[
  {id:1018,main:'Иванов Иван Иванович',co:[],region:'г. Москва',sum:6000000,term:25,created:'01.12.2026',updated:'01.12.2026',stage:'Анкета',banks:[],mine:true},
  {id:1017,main:'Иванов Иван Иванович',co:['Иванова Мария Петровна'],region:'г. Москва',sum:6000000,term:25,created:'01.12.2026',updated:'01.12.2026',banks:[['МКБ','review','01.12.2026'],['Промсвязьбанк','sent','01.12.2026']],mine:true,unread:true},
  {id:1016,main:'Смирнова Анна Сергеевна',co:[],region:'Свердловская область',sum:7000000,term:15,created:'30.11.2026',updated:'30.11.2026',banks:[['Альфа-Банк','ok','30.11.2026'],['Сбербанк','review','30.11.2026'],['ВТБ','no','30.11.2026'],['Совкомбанк','ok','30.11.2026'],['Уралсиб','no','30.11.2026']],mine:false,unread:true},
  {id:1015,main:'Иванов Иван Иванович',co:['Иванова Мария Петровна'],region:'г. Москва',sum:6000000,term:25,created:'30.11.2026',updated:'30.11.2026',stage:'Подписание',banks:[],mine:true},
  {id:1014,main:'Горская Елена Сергеевна',co:[],region:'Московская область',sum:4500000,term:20,created:'30.11.2026',updated:'30.11.2026',banks:[['Уралсиб','no','30.11.2026']],mine:false},
  {id:1013,main:'Тестовый Покупатель Покупатьевич',co:[],region:'г. Москва',sum:5200000,term:25,created:'30.11.2026',updated:'30.11.2026',stage:'Подбор условий',banks:[],mine:true},
  {id:1012,main:'Смирнова Анна Сергеевна',co:['Горская Елена Сергеевна'],region:'Свердловская область',sum:3800000,term:30,created:'29.11.2026',updated:'30.11.2026',banks:[['Альфа-Банк','rework','30.11.2026']],mine:false},
  {id:1011,main:'Иванов Иван Иванович',co:['Иванова Мария Петровна'],region:'г. Москва',sum:6000000,term:25,created:'29.11.2026',updated:'29.11.2026',stage:'Анкета',banks:[],mine:true}];
const bankCnt=(d,k)=>d.banks.filter(b=>b[1]===k).length;
/* Общий статус заявки: до отправки — этап оформления, после — сводка по ответам банков.
   Есть хоть одно одобрение → «Одобрено», отказали все → «Отказ», иначе «В банках» */
const appStatus=d=>!d.banks.length?'Заполнение':bankCnt(d,'ok')?'Одобрено':bankCnt(d,'rework')?'Доработать':bankCnt(d,'no')===d.banks.length?'Отказ':'На рассмотрении';
const appStatusNote=d=>{const n=d.banks.length,ok=bankCnt(d,'ok'),no=bankCnt(d,'no'),rw=bankCnt(d,'rework'),wait=n-ok-no-rw;if(!n)return'';
  if(ok)return`в ${ok} из ${n} ${plural(n,'банка','банков','банков')}`;
  if(rw)return n>1?`просит ${rw} из ${n} ${plural(n,'банка','банков','банков')}`:'';
  if(no===n)return n>1?`во всех ${n} банках`:'';
  return`ждём ${wait} ${plural(wait,'ответ','ответа','ответов')}`};
const BANK_ORDER={ok:0,rework:1,review:2,sent:3,no:4};
const bankIni=b=>(BANKS.find(x=>x[0]===b)||[,b.replace(/[^А-ЯA-Z]/g,'').slice(0,2)||b.slice(0,2).toUpperCase()])[1];
function AppList(){
  const app=useApp(); const {say,devJump,newDeal}=app;
  const [q,setQ]=useState(''); const [mine,setMine]=useState(false); const [unread,setUnread]=useState(false);
  const FF0={region:'Все регионы',status:'Все статусы',bank:'Все банки',from:'',to:'',upFrom:'',upTo:''};
  const [ff,setFf]=useState(FF0); const [openP,setOpenP]=useState(null); const [draft,setDraft]=useState({}); const [rangeErr,setRangeErr]=useState('');
  /* фильтры чипами — как в первых версиях листинга */
  const P=(id,trig,body,right)=>html`<${Anchor} id=${id} open=${openP} setOpen=${x=>{setOpenP(x);setRangeErr('')}} right=${right} trigger=${trig}>${body}<//>`;
  const pickF=(k,items)=>html`<div class="pop"><${Menu} items=${items} value=${ff[k]} onPick=${x=>{setFf(o=>({...o,[k]:x}));setOpenP(null)}}/></div>`;
  const rangeTxt=(a,b)=>a&&b?`${a} – ${b}`:a?`с ${a}`:b?`по ${b}`:'любая';
  const rangePop=(title,a,b)=>html`<div class="pop form"><h4>${title}</h4>
      <div class="grid g2" style=${{gap:'8px'}}><${Field} id=${'r-'+a} label="С" value=${draft.a||''} placeholder="дд.мм.гггг" inputMode="numeric" mask="date" onChange=${x=>{setDraft(o=>({...o,a:x}));setRangeErr('')}}/>
        <${Field} id=${'r-'+b} label="По" value=${draft.b||''} placeholder="дд.мм.гггг" inputMode="numeric" mask="date" onChange=${x=>{setDraft(o=>({...o,b:x}));setRangeErr('')}}/></div>
      <${FieldError} text=${rangeErr}/>
      <button class="btn primary full" onClick=${()=>{const A=draft.a||'',B=draft.b||'';
        if((A&&A.length<10)||(B&&B.length<10)){setRangeErr('Введите дату полностью — дд.мм.гггг');return}
        if(A&&B&&dnum(A)>dnum(B)){setRangeErr('Дата «с» должна быть раньше даты «по»');return}
        setFf(o=>({...o,[a]:A,[b]:B}));setOpenP(null)}}>Применить</button></div>`;
  const inRange=(d,a,b)=>{const x=dnum(d),f=dnum(a),t=dnum(b);return (f==null||x>=f)&&(t==null||x<=t)};
  const [pop,setPop]=useState(null); /* какая строка показывает все банки */
  const [ps,setPs]=useState(false);
  /* текущая заявка из прототипа — первой строкой с живым статусом */
  const cur=app.ldeal.mortgage?[{id:app.dealId,main:app.partOf('main').name||'Новый участник',co:app.parts.filter(p=>p.id!=='main').map(p=>app.partOf(p.id).name||'Новый участник'),
    region:app.f.region,sum:app.calc.loan,term:app.f.term,created:new Date().toLocaleDateString('ru-RU'),updated:new Date().toLocaleDateString('ru-RU'),
    stage:app.mortgageRoute()==='signing'?'Подписание':app.done.podbor?'Анкета':'Подбор условий',
    banks:app.sent.map(b=>[b.name,b.status==='approved'?'ok':b.status==='rejected'?'no':b.status==='review'?'review':'sent','сегодня']),mine:true,live:true}]:[];
  const all=[...cur,...APPS0.filter(d=>!cur.length||d.id!==app.dealId)];
  const list=all.filter(d=>(!q.trim()||[d.main,...d.co,String(d.id)].join(' ').toLowerCase().includes(q.trim().toLowerCase()))&&(!mine||d.mine)&&(!unread||d.unread)
    &&(ff.region==='Все регионы'||d.region===ff.region)&&(ff.status==='Все статусы'||appStatus(d)===ff.status)
    &&(ff.bank==='Все банки'||d.banks.some(x=>x[0]===ff.bank))&&inRange(d.created,ff.from,ff.to)&&inRange(d.updated,ff.upFrom,ff.upTo));
  const unreadN=all.filter(d=>d.unread).length; const bankList=['Все банки',...new Set(all.flatMap(d=>d.banks.map(x=>x[0])))].sort((x,y)=>x==='Все банки'?-1:y==='Все банки'?1:x.localeCompare(y));
  const open=d=>d.live?go(app.mortgageRoute()):devJump(d.banks.length?'status':STAGE_TARGET[d.stage]||'personal');
  const regions=['Все регионы',...new Set(all.map(d=>d.region))];
  return html`<${AppHeader} title="Заявления на ипотеку" action=${html`<button class="btn primary s" onClick=${newDeal}>Новая сделка</button>`}/>
  <main class="wrap applist">
    <h1 class="sr">Заявления на ипотеку</h1>
    <div class="al-bar">
      <label class="search al-search" for="aq">${ic.search(18)}<input id="aq" placeholder="Заёмщик, созаёмщик или номер заявки" value=${q} onInput=${e=>setQ(e.target.value)}/></label>
      <${Checkbox} showLabel checked=${mine} onChange=${setMine} label="Созданные мной"/>
      <${Checkbox} showLabel checked=${unread} onChange=${setUnread} label=${html`Только непрочитанные${unreadN?html` <span class="unread-n">${unreadN}</span>`:''}`}/>
    </div>
    <div class="chips al-chips">
      ${P('region',(o,t)=>html`<${Chip} label="Регион:" value=${allTxt(ff.region)} open=${o} onClick=${t}/>`,pickF('region',regions))}
      ${P('status',(o,t)=>html`<${Chip} label="Статус:" value=${allTxt(ff.status)} open=${o} onClick=${t}/>`,pickF('status',['Все статусы',...Object.keys(APP_STATUS)]))}
      ${P('bank',(o,t)=>html`<${Chip} label="Банк:" value=${allTxt(ff.bank)} open=${o} onClick=${t}/>`,pickF('bank',bankList))}
      ${P('created',(o,t)=>html`<${Chip} label="Создано:" value=${rangeTxt(ff.from,ff.to)} open=${o} onClick=${()=>{setDraft({a:ff.from,b:ff.to});t()}}/>`,rangePop('Дата создания','from','to'))}
      ${P('updated',(o,t)=>html`<${Chip} label="Обновлено:" value=${rangeTxt(ff.upFrom,ff.upTo)} open=${o} onClick=${()=>{setDraft({a:ff.upFrom,b:ff.upTo});t()}}/>`,rangePop('Дата обновления','upFrom','upTo'),true)}
      ${(JSON.stringify(ff)!==JSON.stringify(FF0)||q||mine||unread)&&html`<button class="ghost-link" onClick=${()=>{setFf(FF0);setQ('');setMine(false);setUnread(false);setOpenP(null)}}>${ic.reset(16)}Сброс фильтров</button>`}
      <button class="btn outline al-ps" onClick=${()=>setPs(true)}>${ringIc(22)}Прескоринг клиента</button>
    </div>
    <section class="card al-card">${list.length?html`<div class="table-wrap"><table class="al-t">
      <colgroup><col class="c-who"/><col class="c-reg"/><col class="c-sum"/><col class="c-no"/><col class="c-dt"/><col class="c-st"/><col class="c-bk"/></colgroup>
      <thead><tr><th>Заёмщик и созаёмщики</th><th>Регион</th><th>Сумма и срок</th><th>№ заявки</th><th>Создано</th><th>Статус</th><th>Банки</th></tr></thead>
      <tbody>${list.map(d=>{const st=appStatus(d),bs=[...d.banks].sort((x,y)=>BANK_ORDER[x[1]]-BANK_ORDER[y[1]]),ex=pop===d.id,n=bs.length;
        const toggle=e=>{e.stopPropagation();setPop(ex?null:d.id)};
        return html`<${React.Fragment} key=${d.id}><tr class=${(d.unread?'unread':'')+(ex?' ex':'')} onClick=${()=>open(d)}>
        <td class="al-who"><button class="al-name" onClick=${e=>{e.stopPropagation();open(d)}}><b>${d.main}</b></button>${d.unread&&html`<span class="al-mail" title="Есть новое от банка" aria-label="Есть новое от банка">${ic.mail(16)}</span>`}${d.co.map(c=>html`<small class="al-co" title=${"Созаёмщик: "+c}><span>Созаёмщик</span>${shortFio(c)}</small>`)}</td>
        <td>${d.region}</td><td class="num"><b>${rub(d.sum)}</b><small>на ${years(d.term)}</small></td><td class="num">${d.id}</td><td class="num">${d.created}<small>обновлено ${d.updated}</small></td>
        <td><${Badge} tone=${APP_STATUS[st]}>${st}<//>${appStatusNote(d)&&html`<small>${appStatusNote(d)}</small>`}</td>
        <td>${n?html`<button class="al-bbtn" aria-expanded=${ex} aria-label=${'Ответы банков по заявке № '+d.id} onClick=${toggle}>
            <span class="al-stack">${bs.slice(0,3).map(([b,k])=>html`<span class=${'al-logo '+k} title=${b+' · '+BANK_ST[k][0]}>${bankIni(b)}</span>`)}${n>3&&html`<span class="al-logo more">+${n-3}</span>`}</span>
            <span>${n} ${plural(n,'банк','банка','банков')}</span><span class="al-chev">${ic.chev(16)}</span></button>`
          :html`<span class="al-none">Не отправлена</span>`}</td></tr>
        ${ex&&html`<tr class="al-exp"><td colspan="7"><div class="al-exp-in">${bs.map(([b,k,dt])=>html`<div class="al-bc"><span class=${'al-logo '+k}>${bankIni(b)}</span>
          <div class="al-bc-t"><b>${b}</b><small>Отправлено ${dt}</small></div><${Badge} tone=${BANK_ST[k][1]}>${BANK_ST[k][0]}<//></div>`)}</div></td></tr>`}<//>`})}</tbody></table></div>`
      :html`<div class="empty"><span class="icon-tile">${ic.search(22)}</span><h3>Ничего не нашли</h3><p class="desc">Измените запрос или сбросьте фильтр</p></div>`}</section>
  </main>
  ${ps&&html`<${PrescoreModal} standalone onClose=${()=>setPs(false)}/>`}`;
}
/* ---------- 1.1 Персональные данные ---------- */
const CARD_LABELS={fio:'ФИО',birthDate:'Дата рождения',birthPlace:'Место рождения',gender:'Пол',citizenship:'Гражданство',passNum:'Паспорт',passDate:'Когда выдан',passCode:'Код подразделения',passWho:'Кем выдан',regAddr:'Адрес регистрации',phone:'Телефон',email:'Почта',snils:'СНИЛС',inn:'ИНН'};
/* Сводка данных из карточки сделки: что уже есть, без полей ввода */
function CardSummary({a,keys,onEdit}){
  const list=Object.keys(CARD_LABELS).filter(k=>keys.includes(k)&&has(a,k));
  const miss=PERSONAL_REQ.filter(k=>!has(a,k)).map(k=>CARD_LABELS[k]);
  return html`<div class="cs-card"><div class="cs-card-h"><span class="cs-ic">${ic.file(16)}</span><div><b>Из карточки сделки</b><small>${list.length} ${plural(list.length,'поле','поля','полей')}${miss.length?' · не хватает: '+miss.join(', ').toLowerCase():' · всё на месте'}</small></div>
      <button class="link" onClick=${onEdit}>${ic.pen(14)} Изменить</button></div>
    <dl class="cs-dl">${list.map(k=>html`<div key=${k}><dt>${CARD_LABELS[k]}</dt><dd>${a[k]}</dd></div>`)}</dl></div>`;
}
/* Карточка неполная: алерт со списком недостающего (по клику — к полю) и оранжевая подсветка этих полей */
const GAP_IDS={fio:'p-fio',birthDate:'p-bd',birthPlace:'p-place',passNum:'p-ser',passDate:'p-iss',passCode:'p-code',passWho:'p-who',regAddr:'p-addr',phone:'p-phone',snils:'p-snils',email:'p-mail'};
function CardGaps({a,files}){
  /* неполная карточка: без алерта — только подсвечиваем незаполненные поля */
  const ids=[...(!files.passport.length?['up-pass']:[]),...PERSONAL_REQ.filter(k=>!has(a,k)).map(k=>GAP_IDS[k])];
  if(!ids.length)return null;
  const css=ids.map(id=>id==='up-pass'?'.upz:has(+#up-pass)':'.field:has(#'+id+')').join(',');
  return html`<style>${css}{border-color:var(--color-warning-text)!important;box-shadow:0 0 0 1px var(--color-warning-text)}</style>`;
}
function Personal(){
  const app=useApp(); const {a,setA,files,setFiles,markDone,sber,say,who}=app; const v=useValidation();
  const set=(k,val)=>{setA(o=>({...o,[k]:val}));v.clear(k)};
  const [recog,setRecog]=useState(false);
  /* поля из карточки сделки показываем сводкой; в форме — только недостающие. «Изменить» раскрывает всю форму */
  const [edit,setEdit]=useState(false); const ck=a.cardKeys||[]; const need=k=>true;
  const uploadPassport=fs=>{if(!fs.length)return;setFiles(o=>({...o,passport:[...o.passport,...fs.map(fileObj)]}));v.setErrs({});
    setRecog(true);setTimeout(()=>{setA(o=>{const card=o.cardId&&personOf(o.cardId);const src=card?{...(card.id==='p1'?PASSPORT_DATA:card.id==='p2'?CO_PASSPORT:PASSPORT_DATA),...card.card}:(who==='main'?PASSPORT_DATA:CO_PASSPORT);return {...o,...src,recognized:true,fromPrescore:false}});setRecog(false);say('Паспорт распознан — данные подставлены в поля')},1500)};
  const R=a.recognized;
  const man=(k,id,label,ph,helper,mask='text',im)=>R?html`<${Field} id=${id} label=${label} value=${a[k]} disabled helper="Распознано из паспорта"/>`:html`<${Field} id=${id} label=${label} value=${a[k]} placeholder=${ph} helper=${helper} mask=${mask} inputMode=${im} error=${v.errs[k]} onChange=${x=>set(k,x)}/>`;
  const req=(k,msg)=>!R&&!String(a[k]).trim()?msg:'';
  const next=()=>{ if(v.run({
      passport:!files.passport.length?'Загрузите паспорт — по нему банк сверит личность, а мы заполним данные за вас':'',
      fio:req('fio','Укажите ФИО как в паспорте'),birthDate:!R&&!/^\d{2}\.\d{2}\.\d{4}$/.test(a.birthDate)?'Введите дату рождения в формате дд.мм.гггг':'',
      birthPlace:req('birthPlace','Укажите место рождения — как в паспорте'),passNum:!R&&digits(a.passNum).length!==10?'Серия и номер — 10 цифр с разворота паспорта':'',
      passDate:!R&&!/^\d{2}\.\d{2}\.\d{4}$/.test(a.passDate)?'Введите дату выдачи в формате дд.мм.гггг':'',passCode:!R&&digits(a.passCode).length!==6?'Код подразделения — 6 цифр, например 690-014':'',
      passWho:req('passWho','Укажите, кем выдан паспорт'),regAddr:req('regAddr','Укажите адрес регистрации со страницы прописки'),
      phone:digits(a.phone).length<11?'Нужен полный номер, 11 цифр — банк позвонит по нему, чтобы подтвердить заявку':'',
      snils:digits(a.snils).length!==11?'В СНИЛС 11 цифр. Его можно найти на лицевой стороне свидетельства или в Госуслугах':'',
      email:!emailOk(a.email)?'Проверьте адрес: на него придут уведомления по заявке и ответ банка':'',
      inn:a.inn&&digits(a.inn).length!==12?'ИНН физлица — 12 цифр. Можно оставить поле пустым, если клиент его не знает':'',
      factAddr:a.factDiff&&!a.factAddr.trim()?'Укажите, где клиент живёт сейчас — банк проверяет оба адреса':'',
      ...(a.prevPassport&&!a.firstPassport?{prevSer:digits(a.prevSer||'').length!==4?'Серия — 4 цифры':'',prevNo:digits(a.prevNo||'').length!==6?'Номер — 6 цифр':'',prevDate:!/^\d{2}\.\d{2}\.\d{4}$/.test(a.prevDate||'')?'Введите дату в формате дд.мм.гггг':''}:{}),
      ...(sber?{income:!+digits(a.income||'')?'Укажите ежемесячный доход после вычета налогов':'',monthsHere:a.monthsHere===''||a.monthsHere==null?'Укажите, сколько месяцев клиент работает на текущем месте':''}:{})})){markDone('personal');app.flowNext('personal')} };
  return html`<${AnketaPage} step="personal" onNext=${next} alert=${firstErrAlert(v.errs,'Чтобы перейти дальше, заполните недостающие данные')}>
    <div class="stack"><h1 class="sec acc-dup">Персональные данные</h1><p class="desc">${a.fromCard?'Данные из карточки сделки уже подставлены в поля — проверьте их и заполните недостающее':'Загрузите паспорт и СНИЛС для заполнения данных или введите реквизиты вручную'}</p>
      <div class="grid g2">
        <div class="stack" style=${{gap:'12px'}}><${UploadZone} id="up-pass" title="Паспорт РФ" error=${v.errs.passport} onFiles=${uploadPassport}/>
          ${recog&&html`<p class="helper" role="status">${ic.clock(14)} Распознаём паспорт — заполним поля автоматически…</p>`}
          ${files.passport.map((f,i)=>html`<${FileItem} f=${f} owner=${f.from?f.size+' · из прескоринга':''} onRemove=${()=>setFiles(o=>({...o,passport:o.passport.filter((_,j)=>j!==i)}))}/>`)}</div>
        <div class="stack" style=${{gap:'12px'}}><${UploadZone} id="up-snils" title="СНИЛС" onFiles=${fs=>{setFiles(o=>({...o,snils:[...o.snils,...fs.map(fileObj)]}));set('snils',who==='main'?'123-456-789 01':'234-567-890 12');say('Номер СНИЛС распознан и подставлен в поле')}}/>
          ${files.snils.map((f,i)=>html`<${FileItem} f=${f} onRemove=${()=>setFiles(o=>({...o,snils:o.snils.filter((_,j)=>j!==i)}))}/>`)}</div>
      </div>
      ${a.fromCard&&html`<${CardGaps} a=${a} files=${files}/>`}
      ${R&&html`<${Alert} title=${a.fromPrescore&&files.passport.some(f=>f.from)?'Данные паспорта подтянуты из прескоринга':'Данные распознаны из паспорта'}>Проверьте их — если что-то не так, загрузите более чёткий скан<//>`}
      <div class="grid g2" style=${{marginTop:'8px'}}>
        ${need('fio')&&man('fio','p-fio','ФИО','Фамилия, имя, отчество','Как в паспорте','name')}
        ${need('phone')&&html`<${Field} id="p-phone" label="Номер телефона" value=${a.phone} placeholder="+7 (000) 000-00-00" inputMode="tel" mask="phone" error=${v.errs.phone} onChange=${x=>set('phone',x)}/>`}
      </div>
      ${need('changedName')&&html`<${SelectField} label="Менялась фамилия, имя, отчество" value=${a.changedName} items=${['Не менялось','Менялась фамилия','Менялось имя','Менялось отчество']} onPick=${x=>set('changedName',x)}/>`}
      <div class="grid g2">${need('birthPlace')&&man('birthPlace','p-place','Место рождения','Город или населённый пункт')}${need('birthDate')&&man('birthDate','p-bd','Дата рождения','дд.мм.гггг',null,'date','numeric')}</div>
      ${(need('birthPlace')||need('gender'))&&html`<div class="grid g2"><${SelectField} label="Пол" value=${a.gender} items=${['Мужской','Женский']} onPick=${x=>set('gender',x)}/>${R?html`<${Field} id="p-cit" label="Гражданство" value=${a.citizenship} disabled helper="Распознано из паспорта"/>`:html`<${SelectField} label="Гражданство" value=${a.citizenship} items=${['Российская Федерация','Другое']} onPick=${x=>set('citizenship',x)}/>`}</div>`}
      ${need('inn')&&html`<div class="grid g2"><${Field} id="p-inn" label="ИНН физлица" value=${a.inn} placeholder="000000000000" inputMode="numeric" mask="inn12" helper="12 цифр, необязательно" error=${v.errs.inn} onChange=${x=>set('inn',x)}/></div>`}
    </div>
    <div class="stack"><h1 class="sec">Паспорт и СНИЛС</h1>
      <div class="grid g3">${need('passNum')&&man('passNum','p-ser','Серия и номер','0000 000000','10 цифр','pass','numeric')}${need('passDate')&&man('passDate','p-iss','Когда выдан','дд.мм.гггг',null,'date','numeric')}${need('passCode')&&man('passCode','p-code','Код подразделения','000-000','6 цифр','code','numeric')}</div>
      ${need('passWho')&&man('passWho','p-who','Кем выдан','Как указано в паспорте')}
      <div class="grid g2">${need('regAddr')&&man('regAddr','p-addr','Адрес регистрации','Город, улица, дом, квартира')}
        ${need('snils')&&html`<${Field} id="p-snils" label="СНИЛС" value=${a.snils} placeholder="000-000-000 00" inputMode="numeric" mask="snils" helper="11 цифр" error=${v.errs.snils} onChange=${x=>set('snils',x)}/>`}</div>
      <${Switch} checked=${a.factDiff} onChange=${x=>set('factDiff',x)} label="Фактический адрес отличается от регистрации"/>
      ${a.factDiff&&html`<${Field} id="p-fact" label="Фактический адрес" value=${a.factAddr} placeholder="Город, улица, дом, квартира" mask="text" error=${v.errs.factAddr} onChange=${x=>set('factAddr',x)}/>`}
      ${need('email')&&html`<${Field} id="p-mail" label="Электронная почта контактного лица" value=${a.email} placeholder="name@example.com" inputMode="email" mask="email" helper="Сюда придут уведомления по заявке" error=${v.errs.email} onChange=${x=>set('email',x)}/>`}
      <div class="stack" style=${{gap:'12px'}}>
        <${Switch} checked=${!!a.firstPassport} onChange=${x=>{set('firstPassport',x);if(x)set('prevPassport',false)}} label="Паспорт РФ получен впервые" helper="Ранее паспорт РФ не выдавался, например при получении гражданства РФ"/>
        <${Switch} checked=${a.prevPassport} disabled=${!!a.firstPassport} onChange=${x=>set('prevPassport',x)} label="Есть предыдущий паспорт"/>
        ${a.prevPassport&&!a.firstPassport&&html`<div class="stack" style=${{gap:'12px'}}><h5 class="bm-sub" style=${{margin:'8px 0 0'}}>Предыдущий паспорт</h5>
          <div class="grid g3">
            <${Field} id="p-pser" label="Серия" value=${a.prevSer||''} mask="passSer" helper="4 цифры" error=${v.errs.prevSer} onChange=${x=>set('prevSer',x)}/>
            <${Field} id="p-pno" label="Номер" value=${a.prevNo||''} mask="passNo" helper="6 цифр" error=${v.errs.prevNo} onChange=${x=>set('prevNo',x)}/>
            <${Field} id="p-pdate" label="Когда выдан" value=${a.prevDate||''} mask="date" error=${v.errs.prevDate} onChange=${x=>set('prevDate',x)}/>
          </div></div>`}
      </div>
    </div>
    ${sber&&html`<div class="stack"><h1 class="sec">Доход и работа</h1><p class="desc">Для заявки в Сбербанк достаточно двух вопросов — остальное банк уточнит сам</p>
      <div class="grid g2">
        <${Field} id="p-inc" label="Основной доход, ₽ / мес" value=${a.income?(+digits(a.income)).toLocaleString('ru-RU'):''} placeholder="0" suffix="₽" inputMode="numeric" mask="money" helper="После вычета налогов" error=${v.errs.income} onChange=${x=>set('income',digits(x))}/>
        <${StepperField} id="p-months" label="Месяцев на текущем месте работы" value=${a.monthsHere??''} max=${600} error=${v.errs.monthsHere} onChange=${x=>set('monthsHere',x)}/>
      </div></div>`}<//>`;
}
/* ---------- 1.2 ---------- */
/* Дети: на каждого — дата рождения, свидетельство и отметка об инвалидности.
   Для «Семейной ипотеки» дети обязательны: хотя бы один младше 7 лет на дату договора или с инвалидностью до 18 лет; свидетельства обязательны */
const KID_N=['Нет','1','2','3','4','5','6'];
const parseD=s=>{const m=/^(\d{2})\.(\d{2})\.(\d{4})$/.exec(s||'');if(!m)return null;const d=new Date(+m[3],+m[2]-1,+m[1]);return d.getDate()===+m[1]&&d.getMonth()===+m[2]-1?d:null};
const ageOf=d=>{const n=new Date();let y=n.getFullYear()-d.getFullYear();if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate()))y--;return y};
/* правила семейного блока — проверяются вместе с доходом на шаге «Семья и доход» */
const famRules=(a,f,spouseInApp)=>{const r={};if(/^Выберите/.test(a.marital||''))r.marital='Выберите семейное положение';const fam=/Семейная/.test(f.program);const n=a.kids==='Нет'?0:+a.kids||0;
  const kids=Array.from({length:n},(_,i)=>(a.children||[])[i]||{bd:'',docs:[],dis:false});

    if(fam&&!n)r.kids='Для семейной ипотеки укажите детей — без них программа недоступна';
    kids.forEach((k,i)=>{const d=parseD(k.bd);
      r['cbd'+i]=!d?'Введите дату рождения в формате дд.мм.гггг':d>new Date()?'Дата рождения не может быть в будущем':ageOf(d)>=18?'Указывайте только несовершеннолетних детей':'';
      r['cdoc'+i]=fam&&!spouseInApp&&!k.docs.length?'Для семейной ипотеки нужно свидетельство о рождении':''});
    const allDates=kids.every(k=>parseD(k.bd));
    if(fam&&n&&allDates&&!kids.some(k=>ageOf(parseD(k.bd))<7||k.dis))r.kidsRule='Семейная ипотека доступна, если хотя бы одному ребёнку меньше 7 лет или у ребёнка есть инвалидность';
  return r};
function FamilySection({v}){
  const {a,setA,f,co}=useApp(); const spouseIn=co.some(c=>c.spouse);
  const set=(k,val)=>{setA(o=>({...o,[k]:val}));v.clear(k)};
  const fam=/Семейная/.test(f.program);
  const n=a.kids==='Нет'?0:+a.kids||0;
  const kids=Array.from({length:n},(_,i)=>(a.children||[])[i]||{bd:'',docs:[],dis:false});
  const setKids=cnt=>setA(o=>{const c=o.children||[];return {...o,kids:cnt,children:Array.from({length:cnt==='Нет'?0:+cnt},(_,i)=>c[i]||{bd:'',docs:[],dis:false})}});
  const updK=(i,k,val)=>{setA(o=>{const c=Array.from({length:n},(_,j)=>(o.children||[])[j]||{bd:'',docs:[],dis:false});c[i]={...c[i],[k]:typeof val==='function'?val(c[i][k]):val};return {...o,children:c}});v.clear((k==='bd'?'cbd':k==='docs'?'cdoc':'kidsRule')+(k==='dis'?'':i));v.clear('kidsRule')};
  /* при семейной ипотеке подтягиваем число детей и инвалидность из подбора */
  useEffect(()=>{if(fam&&a.kids==='Нет'&&f.kids){const cnt=String(Math.min(6,f.kids));setA(o=>({...o,kids:cnt,children:Array.from({length:+cnt},(_,i)=>({bd:'',docs:[],dis:i===0&&!!f.kidsDisabled}))}))}},[]);
  return html`<div class="stack"><h1 class="sec">Семейное положение</h1><p class="desc">Укажите семейное положение и количество несовершеннолетних детей</p>
      ${fam&&html`<${Alert} title="Выбрана семейная ипотека">Нужен хотя бы один ребёнок младше 7 лет на дату кредитного договора или ребёнок с инвалидностью до 18 лет. Свидетельства о рождении обязательны<//>`}
      <div class="grid g3">
        <${SelectField} label="Семейное положение" value=${a.marital} items=${['Холост / не замужем','Женат / замужем','В разводе','Вдовец / вдова','Гражданский брак']} error=${v.errs.marital} onPick=${x=>set('marital',x)}/>
        <${SelectField} label="Супруг исключён из сделки" value=${a.spouseExcluded} items=${['Нет','Да, по брачному договору','Да, по нотариальному согласию']} onPick=${x=>set('spouseExcluded',x)}/>
        <${SelectField} label="Несовершеннолетние дети" value=${KID_N.includes(a.kids)?a.kids:'Нет'} items=${KID_N} error=${v.errs.kids} helper=${fam?'Обязательно для семейной ипотеки':null} onPick=${x=>{setKids(x);v.clear('kids')}}/>
      </div>
      ${a.marital==='Женат / замужем'&&!co.length&&html`<${Switch} checked=${a.spouseCo} onChange=${x=>set('spouseCo',x)} label="Супруг(а) участвует как созаёмщик"/>`}
      ${n>0&&html`<div class="kids-grid">${kids.map((k,i)=>{const d=parseD(k.bd),age=d&&d<=new Date()?ageOf(d):null;return html`<div class="kid-card" key=${'kid'+i}>
        <div class="kid-h"><h3>Ребёнок ${i+1}</h3>${age!=null&&age<18&&html`<span class="kid-age">${age===0?'до года':age+' '+plural(age,'год','года','лет')}</span>`}</div>
        <${Field} id=${'k-bd'+i} label="Дата рождения" value=${k.bd} placeholder="дд.мм.гггг" inputMode="numeric" mask="date" error=${v.errs['cbd'+i]} onChange=${x=>updK(i,'bd',x)}/>
        <${UploadZone} id=${'k-doc'+i} title="Свидетельство о рождении" error=${v.errs['cdoc'+i]} onFiles=${fs=>updK(i,'docs',o=>[...o,...fs.map(fileObj)])}/>
        ${!fam&&!k.docs.length&&html`<p class="helper" style=${{margin:'-4px 0 0'}}>${'Необязательно для выбранной программы'}</p>`}
        ${k.docs.map((x,j)=>html`<${FileItem} f=${x} onRemove=${()=>updK(i,'docs',o=>o.filter((_,q)=>q!==j))}/>`)}
        <${Switch} checked=${k.dis} onChange=${x=>updK(i,'dis',x)} label=${'Ребёнок '+(i+1)+' с инвалидностью'}/></div>`})}</div>`}
      ${v.errs.kidsRule&&html`<${Alert} type="warning" title="Условия семейной ипотеки не выполнены">${v.errs.kidsRule}. Проверьте даты рождения или выберите другую программу на шаге «Подбор условий»<//>`}
      <p class="desc" style=${{fontSize:'13px'}}>Данные семьи используются для проверки комплекта документов</p></div>`;
}
/* ---------- 1.3 ---------- */
const PICK='Выберите из списка';
const EXP5=['Менее 6 месяцев','От 6 месяцев до 1 года','От 1 года до 3 лет','От 3 до 5 лет','5 лет и более'];
/* Поле-счётчик: можно ввести число или нажать − / + */
function StepperField({id,label,value,onChange,min=0,max=60,error,helper}){
  const n=value===''?null:+value; const setN=x=>onChange(String(Math.max(min,Math.min(max,x))));
  return html`<div><label class=${'field stepper'+(error?' err':'')} for=${id}><span class="lab">${label}</span>
    <input id=${id} value=${value} placeholder="0" inputmode="numeric" maxlength=${String(max).length} onInput=${e=>{const d=digits(e.target.value);e.target.value=d;onChange(d===''?'':String(Math.min(max,+d)))}}/>
    <span class="stp"><button type="button" aria-label="Уменьшить" disabled=${n===null||n<=min} onClick=${e=>{e.preventDefault();setN((n||0)-1)}}>${ic.minus(18)}</button>
      <button type="button" aria-label="Увеличить" disabled=${n!==null&&n>=max} onClick=${e=>{e.preventDefault();setN(n===null?Math.max(min,1):n+1)}}>${ic.plus(18)}</button></span></label>
    ${error&&typeof error==='string'?html`<${FieldError} text=${error}/>`:helper&&html`<p class="helper">${helper}</p>`}</div>`;
}
const PROOF_ITEMS=['Госуслуги / СФР','2-НДФЛ','Справка по форме банка','По 2 документам | Без подтверждения дохода'];
/* документы о доходе по способу подтверждения: [ключ в files, заголовок, подсказка] */
const docKinds=(proof,noInc)=>noInc?[]:/2-НДФЛ|форме банка/.test(proof||'')?[['ndfl',proof==='2-НДФЛ'?'Справка 2-НДФЛ':'Справка по форме банка'],['work','Трудовая или договор']]
  :/По 2 документам/.test(proof||'')?[['second','Второй документ']]:[];
/* Дети из анкеты заёмщика в анкете супруги: свидетельства можно приложить здесь */
function SharedKids({v}){
  const {mainA,setMainA,f}=useApp(); const n=mainA.kids==='Нет'?0:+mainA.kids||0;
  const kids=Array.from({length:n},(_,i)=>(mainA.children||[])[i]||{bd:'',docs:[],dis:false});
  const add=(i,fs)=>{setMainA(o=>{const c=Array.from({length:n},(_,j)=>(o.children||[])[j]||{bd:'',docs:[],dis:false});c[i]={...c[i],docs:[...c[i].docs,...fs.map(fileObj)]};return {...o,children:c}});v.clear('sdoc'+i)};
  const rm=(i,j)=>setMainA(o=>{const c=[...(o.children||[])];c[i]={...c[i],docs:c[i].docs.filter((_,q)=>q!==j)};return {...o,children:c}});
  return html`<div class="stack"><h1 class="sec">Дети</h1><p class="desc">Указаны в анкете заёмщика${/Семейная/.test(f.program)?' — приложите свидетельства о рождении, если их нет':''}</p>
    <div class="kids-grid">${kids.map((k,i)=>html`<div class="kid-card" key=${'sk'+i}><div class="kid-h"><h3>Ребёнок ${i+1}</h3>${k.bd&&html`<span class="kid-age">${k.bd}</span>`}</div>
      <${UploadZone} id=${'s-doc'+i} title="Свидетельство о рождении" error=${v.errs['sdoc'+i]} onFiles=${fs=>add(i,fs)}/>
      ${k.docs.map((x,j)=>html`<${FileItem} f=${x} onRemove=${()=>rm(i,j)}/>`)}</div>`)}</div></div>`;
}
function Income(){
  const app=useApp(); const {a,setA,markDone,say,who,f,files,setFiles}=app; const v=useValidation();
  const set=(k,val)=>{setA(o=>({...o,[k]:val}));v.clear(k)};
  /* созаёмщик без учёта дохода: только занятость, место работы, образование и стаж */
  const noInc=who!=='main'&&!a.useIncome;
  const jobs=noInc?[]:(a.jobs||[]);
  const updJ=(i,k,val)=>{setA(o=>({...o,jobs:o.jobs.map((x,j)=>j===i?{...x,[k]:val}:x)}));v.clear('j'+k+i)};
  const addJ=()=>setA(o=>({...o,jobs:[...(o.jobs||[]),{kind:'Совместительство',org:'',inn:'',pos:'',start:'',income:''}]}));
  const delJ=i=>{setA(o=>({...o,jobs:o.jobs.filter((_,j)=>j!==i)}));v.setErrs({})};
  const jobRules={};jobs.forEach((x,i)=>{
    jobRules['jorg'+i]=!x.org.trim()?'Укажите организацию — как в договоре':'';
    jobRules['jinn'+i]=digits(x.inn).length!==10?'ИНН организации — 10 цифр':'';
    jobRules['jpos'+i]=!x.pos.trim()?'Укажите должность или вид работ':'';
    jobRules['jstart'+i]=!/^\d{2}\.\d{2}\.\d{4}$/.test(x.start)?'Введите дату начала в формате дд.мм.гггг':'';
    jobRules['jincome'+i]=!(+digits(x.income)>0)?'Укажите доход на этом месте после вычета налогов':''});
  const dk=docKinds(a.proof,noInc); const spouseIn=app.co.some(c=>c.spouse); const meSpouse=app.co.some(c=>c.id===who&&c.spouse);
  /* дети в анкете супруги — только если у заёмщика не хватает свидетельств (проверяем при открытии шага) */
  const kidsList=(app.mainA.children||[]).slice(0,app.mainA.kids==='Нет'?0:+app.mainA.kids||0); const [kidsGap]=useState(()=>kidsList.some(k=>!k.docs.length));
  const kidRules={};if(false)(app.mainA.children||[]).slice(0,app.mainA.kids==='Нет'?0:+app.mainA.kids).forEach((k,i)=>{kidRules['sdoc'+i]=!k.docs.length?'Приложите свидетельство о рождении — для семейной ипотеки оно обязательно':''});
  const next=()=>{ if(v.run({...(who==='main'?famRules(a,f,false):{}),
      empType:/^Выберите/.test(a.empType)?'Выберите тип занятости':'',contract:a.empType==='По найму'&&/^Выберите/.test(a.contract)?'Выберите вид договора':'',proof:!noInc&&/^Выберите/.test(a.proof)?'Выберите способ подтверждения дохода':'',...kidRules,...Object.fromEntries(dk.map(([k,t])=>['doc_'+k,!(files[k]||[]).length?'Загрузите: '+t.toLowerCase():''])),
      income:!noInc&&!(+digits(a.income)>0)?'Укажите доход после вычета налогов — от него зависит, какую сумму одобрит банк':'',
      org:!a.org.trim()?'Укажите работодателя так, как в трудовом договоре — банк проверит его по ИНН':'',
      orgInn:digits(a.orgInn).length!==10?'У организации ИНН из 10 цифр. Его можно взять из справки или трудового договора':'',
      position:!a.position.trim()?'Укажите должность — банк учитывает её при оценке стабильности дохода':'',
      workPhone:digits(a.workPhone).length<11?'Нужен рабочий номер полностью — банк может позвонить в отдел кадров для подтверждения':'',
      startDate:!/^\d{2}\.\d{2}\.\d{4}$/.test(a.startDate)?'Введите дату в формате дд.мм.гггг — по ней считается стаж на текущем месте':'',...jobRules,eduLevel:a.eduLevel===PICK?'Выберите уровень образования':'',expYears:a.expYears===''?'Укажите общий стаж — можно 0, если клиент только начал работать':'',
      jobs3:a.jobs3===''||+a.jobs3<1?'Укажите хотя бы одно место работы за последние 3 года':'',exp5:a.exp5===PICK?'Выберите стаж за последние 5 лет':''})){markDone('income');app.flowNext('income')} };
  return html`<${AnketaPage} step="income" onNext=${next} alert=${firstErrAlert(v.errs,who==='main'?'Не хватает данных о семье и доходе':'Не хватает данных о работе')}>
    ${who==='main'&&html`<${FamilySection} v=${v}/>`}
    
    ${who!=='main'&&html`<div class="inc-sw"><${Switch} checked=${!!a.useIncome} onChange=${x=>setA(o=>({...o,useIncome:x}))} label="Учитывать доход созаёмщика"/>
      <small>${a.useIncome?'Доход созаёмщика добавим к доходу заёмщика':'Банк оценит платёжеспособность по доходу заёмщика. У созаёмщика заполним только занятость, место работы и стаж'}</small></div>`}
    <div class="stack"><h1 class="sec">${noInc?'Занятость':'Доход участника'}</h1><p class="desc">${noInc?'Банку нужны только сведения о работе':'Изменения сразу влияют на расчёт платёжеспособности'}</p>
      <div class="grid g2">
        <${SelectField} label="Тип занятости" value=${a.empType} items=${['По найму','ИП','Самозанятый','Собственник бизнеса','Пенсионер']} error=${v.errs.empType} onPick=${x=>set('empType',x)}/>
        <${SelectField} label="Вид трудового договора" value=${a.contract} items=${['Бессрочный трудовой договор','Срочный трудовой договор','ГПХ']} error=${v.errs.contract} onPick=${x=>set('contract',x)}/>
        ${!noInc&&html`<${SelectField} label="Тип подтверждения дохода" value=${a.proof} items=${PROOF_ITEMS} error=${v.errs.proof} onPick=${x=>set('proof',x)}/>
        <${Field} id="i-inc" label="Основной доход, ₽ / мес" value=${a.income?(+digits(a.income)).toLocaleString('ru-RU'):''} placeholder="0" suffix="₽" inputMode="numeric" mask="money" helper="Сумма после вычета налогов" error=${v.errs.income} onChange=${x=>set('income',digits(x))}/>
        <${SelectField} label="Зарплатный банк" value=${a.salaryBank} items=${['Не выбран',...BANKS.slice(0,10).map(b=>b[0])]} onPick=${x=>set('salaryBank',x)}/>
        <${SelectField} label="Дополнительный доход" value=${a.extraIncome} items=${['Нет','Аренда','Совместительство','Пенсия']} onPick=${x=>set('extraIncome',x)}/>`}
      </div>
      ${dk.length?html`<div class="grid g2">${dk.map(([k,t])=>html`<div class="stack" style=${{gap:'8px'}} key=${k}><${UploadZone} id=${'up-'+k} title=${t} error=${v.errs['doc_'+k]} onFiles=${fs=>{setFiles(o=>({...o,[k]:[...(o[k]||[]),...fs.map(fileObj)]}));v.clear('doc_'+k)}}/>
        ${(files[k]||[]).map((x,i)=>html`<${FileItem} f=${x} onRemove=${()=>setFiles(o=>({...o,[k]:o[k].filter((_,j)=>j!==i)}))}/>`)}</div>`)}</div>`:null}
      ${noInc||dk.length?null:a.proof==='Госуслуги / СФР'?html`<${Alert} title="Справка о доходах не требуется">Для выбранного способа подтверждения достаточно выписки с Госуслуг<//>`
        :html`<${Alert} title="Понадобится справка о доходах">Загрузите её на шаге подписания вместе с остальными документами<//>`}</div>
    <div class="stack"><h1 class="sec">Место работы</h1>
      <div class="inset-white"><h3>Основное место работы</h3>
        <div class="grid g2">
          <${Field} id="w-org" label="Организация" value=${a.org} placeholder="Название организации" mask="text" helper=${a.orgAuto==='org'?'Подставили по ИНН':'Как в трудовом договоре'} error=${v.errs.org} onChange=${x=>{set('org',x);const m=orgByName(x);if(m&&digits(a.orgInn||'')!==m[1]){set('orgInn',m[1]);set('orgAuto','inn')}else if(!m&&a.orgAuto==='inn'){set('orgAuto','')}}}/>
          <${Field} id="w-inn" label="ИНН организации" value=${a.orgInn} placeholder="0000000000" inputMode="numeric" mask="inn10" helper=${a.orgAuto==='inn'?'Подставили по названию организации':'10 цифр'} error=${v.errs.orgInn} onChange=${x=>{set('orgInn',x);const m=orgByInn(x);if(m&&a.org!==m[0]){set('org',m[0]);set('orgAuto','org')}else if(!m&&a.orgAuto==='org'){set('orgAuto','')}}}/>
          <${Field} id="w-pos" label="Должность" value=${a.position} placeholder="Например, менеджер" mask="name" helper="Как в трудовом договоре" error=${v.errs.position} onChange=${x=>set('position',x)}/>
          <${Field} id="w-ph" label="Рабочий телефон" value=${a.workPhone} placeholder="+7 (000) 000-00-00" inputMode="tel" mask="phone" helper="Отдел кадров или бухгалтерия" error=${v.errs.workPhone} onChange=${x=>set('workPhone',x)}/>
          <${Field} id="w-start" label="Дата начала работы" value=${a.startDate} placeholder="дд.мм.гггг" inputMode="numeric" mask="date" helper="На текущем месте" error=${v.errs.startDate} onChange=${x=>set('startDate',x)}/>
        </div></div>
      ${jobs.map((x,i)=>html`<div class="inset-white" key=${'job'+i}>
        <div class="row" style=${{justifyContent:'space-between'}}><h3>Дополнительное место работы${jobs.length>1?' '+(i+1):''}</h3>
          <button class="part-x" aria-label="Убрать место работы" onClick=${()=>delJ(i)}>${ic.x(16)}</button></div>
        <div class="grid g2">
          <${SelectField} label="Тип работы" value=${x.kind} items=${['Совместительство','ГПХ','Самозанятость','ИП']} onPick=${val=>updJ(i,'kind',val)}/>
          <${Field} id=${'j-inc'+i} label="Доход на этом месте, ₽ / мес" value=${x.income?(+digits(x.income)).toLocaleString('ru-RU'):''} placeholder="0" suffix="₽" inputMode="numeric" mask="money" helper="После вычета налогов" error=${v.errs['jincome'+i]} onChange=${val=>updJ(i,'income',digits(val))}/>
          <${Field} id=${'j-org'+i} label="Организация" value=${x.org} placeholder="Название организации" mask="text" helper="Как в договоре" error=${v.errs['jorg'+i]} onChange=${val=>updJ(i,'org',val)}/>
          <${Field} id=${'j-inn'+i} label="ИНН организации" value=${x.inn} placeholder="0000000000" inputMode="numeric" mask="inn10" helper="10 цифр" error=${v.errs['jinn'+i]} onChange=${val=>updJ(i,'inn',val)}/>
          <${Field} id=${'j-pos'+i} label="Должность или вид работ" value=${x.pos} placeholder="Например, консультант" mask="text" helper="Как в договоре" error=${v.errs['jpos'+i]} onChange=${val=>updJ(i,'pos',val)}/>
          <${Field} id=${'j-start'+i} label="Дата начала работы" value=${x.start} placeholder="дд.мм.гггг" inputMode="numeric" mask="date" helper="На этом месте" error=${v.errs['jstart'+i]} onChange=${val=>updJ(i,'start',val)}/>
        </div></div>`)}
      ${!noInc&&jobs.length<3&&html`<div><button class="btn outline" onClick=${addJ}>${ic.plus(16)} Добавить дополнительное место работы</button></div>`}</div>
    <div class="stack"><h1 class="sec">Образование и стаж</h1><p class="desc">Банки учитывают их при оценке стабильности дохода</p>
      <div class="grid g2">
        <${SelectField} label="Образование" value=${a.eduLevel} items=${EDU_LEVELS} error=${v.errs.eduLevel} onPick=${x=>set('eduLevel',x)}/>
        <${StepperField} id="e-exp" label="Общий трудовой стаж, лет" value=${a.expYears} error=${v.errs.expYears} onChange=${x=>set('expYears',x)}/>
        <${StepperField} id="e-jobs3" label="Мест работы за 3 года" value=${a.jobs3} min=${1} max=${20} error=${v.errs.jobs3} onChange=${x=>set('jobs3',x)}/>
        <${SelectField} label="Стаж за последние 5 лет" value=${a.exp5} items=${EXP5} error=${v.errs.exp5} onPick=${x=>set('exp5',x)}/>
      </div></div><//>`;
}
/* ---------- 1.4 ---------- */
const ymText=m=>{const y=Math.floor(m/12),r=m%12;return [y&&y+' '+plural(y,'год','года','лет'),r&&r+' '+plural(r,'месяц','месяца','месяцев')].filter(Boolean).join(' ')||'меньше месяца'};
/* стаж на текущем месте — из даты начала работы на шаге «Доход и работа» */
const tenureMonths=d=>{const m=/^(\d{2})\.(\d{2})\.(\d{4})$/.exec(d||'');if(!m)return null;const s=new Date(+m[3],+m[2]-1,+m[1]),n=new Date();
  let t=(n.getFullYear()-s.getFullYear())*12+n.getMonth()-s.getMonth();if(n.getDate()<s.getDate())t--;return t<0?null:t};
const EDU_LEVELS=['Среднее','Среднее специальное','Неоконченное высшее','Высшее','Учёная степень'];
const EDU_EMPTY={level:'Выберите',year:'',place:'',spec:''};
const eduText=x=>`${x.level}${x.year?', '+x.year:''}${x.place?' · '+x.place:''}`;
function Education(){
  const {a,setA,markDone}=useApp(); const v=useValidation();
  const edus=a.edus;
  const upd=(i,k,val)=>{setA(o=>({...o,edus:o.edus.map((x,j)=>j===i?{...x,[k]:val}:x)}));v.clear(k+i)};
  const add=()=>setA(o=>({...o,edus:[...o.edus,{...EDU_EMPTY}]}));
  const del=i=>{setA(o=>({...o,edus:o.edus.filter((_,j)=>j!==i)}));v.setErrs({})};
  const nowY=new Date().getFullYear(), birthY=+(a.birthDate||'').slice(6)||0;
  const next=()=>{ const rules={};
    edus.forEach((x,i)=>{const picked=x.level!=='Выберите',school=x.level==='Среднее',unf=x.level==='Неоконченное высшее',y=+x.year;
      rules['level'+i]=!picked?(i?'Выберите уровень или уберите это образование':'Выберите уровень образования — это один из параметров скоринга банка'):'';
      rules['place'+i]=picked&&!school&&!x.place.trim()?'Укажите учебное заведение — как в дипломе':'';
      rules['year'+i]=!picked?'':x.year.length!==4?(unf?'Укажите ожидаемый год окончания — 4 цифры':'Укажите год окончания — 4 цифры, например 2008'):
        (unf?(y<nowY||y>nowY+6?`Ожидаемый год окончания — с ${nowY} по ${nowY+6}.`:''):
        (y>nowY?'Год окончания не может быть в будущем. Если ещё учитесь — выберите «Неоконченное высшее»':(birthY&&y<birthY+14?`Год окончания не может быть раньше ${birthY+14} — заёмщику тогда было меньше 14 лет`:(y<1950?'Проверьте год окончания':''))));
    });
    if(v.run(rules)){markDone('education');go('signing')} };
  const block=(x,i)=>{const picked=x.level!=='Выберите',school=x.level==='Среднее',unf=x.level==='Неоконченное высшее';
    return html`<div class="inset-white" key=${i}>
      <div class="row" style=${{justifyContent:'space-between'}}><h3>${i?'Дополнительное образование':'Основное образование'}</h3>
        ${i>0&&html`<button class="part-x" aria-label="Убрать образование" onClick=${()=>del(i)}>${ic.x(16)}</button>`}</div>
      <div class="grid g2">
        <${SelectField} label="Уровень образования" value=${x.level} items=${EDU_LEVELS} onPick=${val=>upd(i,'level',val)} error=${v.errs['level'+i]}/>
        ${picked&&html`<${Field} id=${'e-year'+i} label=${unf?'Ожидаемый год окончания':school?'Год окончания школы':'Год окончания'} value=${x.year} placeholder="гггг" inputMode="numeric" mask="year" helper=${unf?'Если ещё учитесь':'Как в дипломе или аттестате'} error=${v.errs['year'+i]} onChange=${val=>upd(i,'year',val)}/>`}
      </div>
      ${picked&&!school&&html`<div class="grid g2">
        <${Field} id=${'e-place'+i} label="Учебное заведение" value=${x.place} placeholder="Например, ТвГУ" mask="text" helper="Как в дипломе" error=${v.errs['place'+i]} onChange=${val=>upd(i,'place',val)}/>
        <${Field} id=${'e-spec'+i} label="Специальность" value=${x.spec} placeholder="Например, экономист" mask="text" helper="Необязательно" onChange=${val=>upd(i,'spec',val)}/>
      </div>`}</div>`};
  return html`<${AnketaPage} step="education" onNext=${next} alert=${firstErrAlert(v.errs,'Заполните образование')}>
    <div class="stack"><h1 class="sec">Образование</h1><p class="desc">Уровень образования учитывается в скоринге банка. Если дипломов несколько — добавьте каждый</p>
      ${edus.map(block)}
      ${edus.length<4&&html`<div><button class="btn outline" onClick=${add}>${ic.plus(16)} Добавить образование</button></div>`}
    </div><//>`;
}
/* ---------- 1.5 Подписание ---------- */
function SignaturePad({onDraw,clearKey,error}){
  const ref=useRef(); const drawing=useRef(false); const [has,setHas]=useState(false);
  useEffect(()=>{const c=ref.current;const r=c.getBoundingClientRect();c.width=r.width*2;c.height=r.height*2;const x=c.getContext('2d');x.scale(2,2);x.lineWidth=2.2;x.lineCap='round';x.strokeStyle='#0c2ad0';setHas(false);onDraw(false)},[clearKey]);
  const pos=e=>{const r=ref.current.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  const down=e=>{drawing.current=true;ref.current.setPointerCapture(e.pointerId);const x=ref.current.getContext('2d');x.beginPath();x.moveTo(...pos(e))};
  const move=e=>{if(!drawing.current)return;const x=ref.current.getContext('2d');x.lineTo(...pos(e));x.stroke();if(!has){setHas(true);onDraw(true)}};
  return html`<div class=${'pad'+(error?' err':'')}><canvas ref=${ref} onPointerDown=${down} onPointerMove=${move} onPointerUp=${()=>drawing.current=false} aria-label="Поле для подписи"></canvas>
    ${!has&&html`<div class="ph">${ic.pen(22)}Нарисуйте подпись мышью или пальцем</div>`}</div>`;
}
function SberSend({onSend}){
  const app=useApp(); const {files,a,f,calc}=app;
  const docs=[...files.passport,...files.snils];
  const summary=[['personal','Персональные данные',`${a.fio||'—'} · ${a.birthDate||'—'} · паспорт ${a.passNum||'—'}`],
    ['personal','Доход и работа',`${a.income?rub(+digits(a.income)):'—'} в месяц · ${a.monthsHere||0} ${plural(+a.monthsHere||0,'месяц','месяца','месяцев')} на текущем месте`],
    ['podbor','Условия',`${f.program} · ${rub(calc.loan)} · ${years(calc.termOf('Сбербанк'))}`]];
  const side=html`<section class="side-card"><span class="icon-tile blue">${ic.send(20)}</span><div><h4>Отправка без подписания</h4><p class="desc" style=${{fontSize:'13px'}}>Для заявки в Сбербанк подписание анкеты не нужно — после отправки заявка сразу уходит в банк</p></div>
    <div class="row" style=${{justifyContent:'space-between'}}><span>Сбербанк</span><${Badge} tone="accent">Готово к отправке<//></div></section>`;
  return html`<${AnketaPage} step="signing" onNext=${onSend} primary="Отправить в Сбербанк" extraSide=${side}>
    <div class="stack"><h1 class="sec">Проверьте данные заявки</h1><p class="desc">Короткая анкета для Сбербанка. Если что-то не так — вернитесь к нужному шагу</p>
      <div class="sum">${summary.map(([k,t,d])=>html`<div class="sum-row" key=${t}><span class=${'tick'+(app.done[k]?'':' no')}>${app.done[k]?ic.check(14):'!'}</span><div class="tx"><b>${t}</b><small>${d}</small></div><a class="link" href=${'#'+k} onClick=${e=>{e.preventDefault();go(k)}}>Изменить</a></div>`)}</div></div>
    ${docs.length>0&&html`<div class="stack"><h1 class="sec">Документы</h1><div class="grid g2">${docs.map(d=>html`<${FileItem} f=${d}/>`)}</div></div>`}
  <//>`;
}
/* Подписание одного участника: у каждого свой способ и статус */
function SignCard({pid}){
  const app=useApp(); const {f,calc,say}=app; const x=app.partOf(pid); const sign=app.signOf(pid);
  const v=useValidation(); const [clearKey,setClearKey]=useState(0);
  const setS=p=>app.setSignOf(pid,o=>({...o,...p}));
  const phone=x.a.phone||'+7 (900) 123-45-67';
  const sendSms=()=>{setS({status:'sent'});say('Ссылка отправлена на '+phone);setTimeout(()=>{app.setSignOf(pid,o=>o.status==='sent'?{...o,status:'signed'}:o)},2500)};
  const confirmPaper=()=>{if(v.run({paper:!sign.paperFiles.length?'Загрузите сканы подписанных анкеты и согласия — без них банк не примет заявку':''})){setS({status:'signed'});say('Комплект подтверждён')}};
  const signScreen=()=>{if(v.run({agree:!sign.agree?'Отметьте, что участник ознакомился с документами':'',drawn:!sign.drawn?'Нужна подпись участника в поле ниже':''})){setS({status:'signed'});say('Документы подписаны · '+(x.name||x.role))}};
  const statusBadge=sign.status==='signed'?html`<${Badge} tone="success">Подписано<//>`:sign.status==='sent'?html`<${Badge} tone="accent">Ссылка отправлена<//>`:html`<span class="badge" style=${{background:'var(--color-warning-bg)',color:'var(--color-warning-text)'}}><span class="dot"></span>Не подписано</span>`;
  return html`      <div class="participant">
        <div class="p-head"><span class="avatar">${x.name?initials(x.name):x.i+1}</span><div class="tx"><h3>${x.name||'Новый участник'}</h3><small>${x.role} · анкета и согласие</small></div>${statusBadge}</div>
        ${sign.status==='signed'?html`<div class="hero-blue ok"><span class="icon-tile">${ic.badgeCheck(24)}</span><h3>Документы подписаны</h3><p>Анкета и согласие готовы к отправке. Нажмите «Отправить в банки»</p>
            <button class="link" onClick=${()=>{setS({status:'none',agree:false,drawn:false,paperFiles:[]});setClearKey(k=>k+1)}}>Подписать заново</button></div>`
        :html`<div class="segtabs" role="tablist">${[['phone','На телефоне'],['paper','Бумажная версия'],['screen','На экране']].map(([k,n])=>html`<button role="tab" aria-selected=${sign.method===k} class=${sign.method===k?'on':''} onClick=${()=>{setS({method:k});v.setErrs({})}}>${n}</button>`)}</div>
        ${sign.method==='phone'&&html`<div class="row sign-phone"><span class="icon-tile blue" style=${{width:'72px',height:'72px',borderRadius:'16px'}}>${ic.phone(28)}</span>
          <div class="stack" style=${{gap:'12px'}}><h3>Отправьте ссылку участнику</h3><p class="desc" style=${{fontSize:'13px'}}>${phone} · отдельная ссылка на анкету и согласие</p>
            <div>${sign.status==='sent'?html`<span class="desc" style=${{fontSize:'13px'}}>${ic.clock(14)} Ждём, пока клиент подпишет по ссылке…</span>`:html`<button class="btn outline" onClick=${sendSms}>${ic.send(16)} Отправить ссылку по СМС</button>`}</div></div></div>`}
        ${sign.method==='paper'&&html`<div class="stack">
          <div class="num-step"><span class="n">1</span><div class="tx"><b>Скачайте и распечатайте документы</b><small>Анкета и согласие для этого участника</small></div><button class="btn outline" onClick=${()=>say('Анкета и согласие скачаны')}>${ic.download(16)} Скачать анкету и согласие</button></div>
          <div class="num-step"><span class="n">2</span><div class="tx"><b>Получите подпись на анкете и согласии</b><small>Проверьте комплект перед загрузкой</small></div></div>
          <${UploadZone} id=${'up-paper-'+pid} title="Подписанные документы" limits="PDF, JPEG, PNG до 20 МБ · можно один PDF с обоими документами" multiple error=${v.errs.paper} onFiles=${fs=>{setS({paperFiles:[...sign.paperFiles,...fs.map(fileObj)]});v.clear('paper')}}/>
          ${sign.paperFiles.map((p,i)=>html`<${FileItem} f=${p} onRemove=${()=>setS({paperFiles:sign.paperFiles.filter((_,j)=>j!==i)})}/>`)}
          <div class="row-btns"><button class="btn outline" onClick=${confirmPaper}>${ic.check(16)} Подтвердить комплект</button></div></div>`}
        ${sign.method==='screen'&&html`<div class="stack">
          <div class="doc-box"><div class="row" style=${{justifyContent:'space-between'}}><h3>Анкета и согласие</h3><button class="link" onClick=${()=>say('Полный текст документов — вне прототипа')}>Открыть полностью</button></div>
            <p>Участник ознакомлен с параметрами ипотечной заявки: ${f.program}, ${rub(calc.loan)} на ${years(f.term)}.</p><p>Подписываемые документы: анкета участника и согласие на обработку персональных данных</p></div>
          <div><${Checkbox} showLabel checked=${sign.agree} onChange=${x=>{setS({agree:x});v.clear('agree')}} label="Ознакомлен с документами"/><${FieldError} text=${v.errs.agree}/></div>
          <div><${SignaturePad} clearKey=${clearKey} error=${v.errs.drawn} onDraw=${d=>{app.setSignOf(pid,o=>({...o,drawn:d}));if(d)v.clear('drawn')}}/><${FieldError} text=${v.errs.drawn}/></div>
          <div class="row-btns"><button class="btn outline" onClick=${()=>setClearKey(k=>k+1)}>Очистить</button><button class="btn outline" onClick=${()=>{setS({drawn:true});v.clear('drawn');say('Подпись из профиля клиента вставлена')}}>Вставить подпись</button><button class="btn outline" onClick=${signScreen}>${ic.check(16)} Подписать документы</button></div></div>`}`}
      </div>`;
}
function Signing(){
  const app=useApp(); const {sign,setSign,files,a,f,calc,selected,say,markDone}=app;
  const [needSign,setNeedSign]=useState(false); const v=useValidation();
  const [clearKey,setClearKey]=useState(0);
  /* в новой заявке — только банки, куда ещё не отправляли */
  const banks=app.draftBanks().length?app.draftBanks():[...selected].length?[...selected]:['Абсолют Банк','Уралсиб'];
  const allSigned=app.parts.every(p=>app.signOf(p.id).status==='signed');
  useEffect(()=>{if(allSigned)setNeedSign(false)},[allSigned]);
  const setS=p=>setSign(o=>({...o,...p}));
  const sendSms=()=>{setS({status:'sent'});say('Ссылка отправлена на +7 (900) 123-45-67');setTimeout(()=>{setSign(o=>o.status==='sent'?{...o,status:'signed'}:o)},2500)};
  const confirmPaper=()=>{if(v.run({paper:!sign.paperFiles.length?'Загрузите сканы подписанных анкеты и согласия — без них банк не примет заявку':''})){setS({status:'signed'});say('Комплект подтверждён')}};
  const signScreen=()=>{if(v.run({agree:!sign.agree?'Отметьте, что клиент ознакомился с документами — это обязательное условие банка':'',drawn:!sign.drawn?'Нужна подпись клиента в поле ниже':''})){setS({status:'signed'});say('Документы подписаны')}};
  const [mailErr,setMailErr]=useState({});
  const toBanks=()=>{const me={};banks.forEach(n=>{if(!app.recipsOf(n).length)me[n]='Выберите хотя бы одну почту — без неё анкета не уйдёт в банк'});setMailErr(me);if(Object.keys(me).length){toFirstErr();return}
    if(!app.sber&&app.parts.some(p=>app.signOf(p.id).status!=='signed')){setNeedSign(true);return}if(app.sent.length&&banks.every(n=>app.sent.some(x=>x.name===n))){say('Во все выбранные банки заявка уже отправлена — отметьте новый банк на шаге подбора');return}markDone('signing');app.sendToBanks(banks);if(app.sber)say('Заявка отправлена в Сбербанк');go('status')};
  if(app.sber)return html`<${SberSend} onSend=${toBanks}/>`;
  const docs=[...files.passport,...files.snils,{name:'Выписка СФР о доходах.pdf',size:'0,9 МБ'},{name:'Трудовая книжка.pdf',size:'1,2 МБ'}];
  const statusBadge=sign.status==='signed'?html`<${Badge} tone="success">Подписано<//>`:sign.status==='sent'?html`<${Badge} tone="accent">Ссылка отправлена<//>`:html`<span class="badge" style=${{background:'var(--color-warning-bg)',color:'var(--color-warning-text)'}}><span class="dot"></span>Не подписано</span>`;
  const summary=[['personal','Персональные данные',`${a.fio||'—'} · ${a.birthDate||'—'} · паспорт ${a.passNum||'—'}`],['family','Семейное положение',`${a.marital} · детей: ${a.kids.toLowerCase()} · ${a.spouseCo?'супруг — созаёмщик':'супруг не созаёмщик'}`],['income','Доход и работа',`${a.empType} · ${a.income?rub(+a.income)+' / мес':'доход не указан'} · ${a.org||'место работы не указано'}${a.jobs&&a.jobs.length?' + '+a.jobs.length+' доп.':''}`],['income','Образование и стаж',a.eduLevel===PICK?'Не заполнено':`${a.eduLevel} · стаж ${a.expYears||0} ${plural(+a.expYears||0,'год','года','лет')} · мест работы за 3 года: ${a.jobs3||0}`]];
  const pkg=html`<section class="side-card"><span class="icon-tile blue">${ic.shield(20)}</span><div><h4>Пакет к отправке</h4><p class="desc" style=${{fontSize:'13px'}}>Каждый участник подписывает свою анкету и согласие</p></div>
    <div class="row" style=${{flexWrap:'nowrap'}}><span style=${{color:'var(--color-text-secondary)'}}>${ic.file(20)}</span><div style=${{flex:1}}><b style=${{fontSize:'14px'}}>${a.fio||'Заёмщик'}</b><div class="desc" style=${{fontSize:'12px'}}>Анкета и согласие · ${sign.status==='signed'?'подписаны':'ожидают подпись'}</div></div><span style=${{color:sign.status==='signed'?'var(--color-success)':'var(--color-text-secondary)'}}>${sign.status==='signed'?ic.badgeCheck(18):ic.clock(18)}</span></div>
    <b style=${{marginTop:'8px'}}>Банки-получатели</b>${banks.map(b=>html`<div class="row" style=${{justifyContent:'space-between'}}><span>${b}</span><${Badge} tone=${sign.status==='signed'?'success':'neutral'}>${sign.status==='signed'?'Готово':'Ждёт подписи'}<//></div>`)}</section>`;
  return html`<${AnketaPage} step="signing" onNext=${toBanks} primary="Отправить в банки"
      alert=${needSign&&html`<${Alert} type="warning" title="Документы ещё не подписаны">Выберите способ подписания для каждого участника и завершите его — после этого пакет уйдёт в ${banks.length} ${plural(banks.length,'банк','банка','банков')}.<//>`}>
    <div class="stack"><h1 class="sec">Способ подписания</h1><p class="desc">Каждый участник выбирает удобный способ подписания анкеты и согласия</p>
      ${app.parts.map(p=>html`<${SignCard} key=${p.id} pid=${p.id}/>`)}
      </div>
    <div class="stack"><h1 class="sec">Получатели в банках</h1><p class="desc">На какие почты банка отправить анкету — можно выбрать несколько</p>
      <div class="grid g2">${banks.map(n=>html`<${MultiSelectField} key=${n} label=${n} options=${mailsOf(n)} value=${app.recipsOf(n)} error=${mailErr[n]}
        onChange=${v=>{app.setRecipsOf(n,v);setMailErr(o=>({...o,[n]:''}))}} note="Доступные адреса получателей определяются настройками пользователя и подразделения банка"/>`)}</div></div>
<//>`;
}
/* ---------- 1.6 Статус ---------- */
/* Параметры, на которых банк одобрил заявку; брокер может поправить их по ответу банка */
/* Решение банка (демо). Сценарий 01 «Стандартная, один заёмщик»: Альфа-Банк одобряет меньшую сумму — 80% от запрошенной */
const bankDecision=(name,o,calc,f,parts)=>{const req=calc.loanOf(name);
  const cut=name==='Альфа-Банк'&&/Стандартная/.test(f.program)&&parts.length===1;
  return {sum:cut?Math.floor(req*0.8/100000)*100000:req,rate:+(o.rate-0.4).toFixed(2),term:calc.termOf(name),cut,req}};
function ApprovedParams({b,o,onSave}){
  const {calc,f,parts}=useApp(); const dec=bankDecision(b.name,o,calc,f,parts);
  const base=b.appr||dec; const req=calc.loanOf(b.name); const less=base.sum<req; const gap=req-base.sum;
  const [edit,setEdit]=useState(false); const [d,setD]=useState({sum:String(base.sum),rate:String(base.rate).replace('.',','),term:String(base.term)});
  const pay=annuity(base.sum,base.rate,base.term); const until=new Date(Date.now()+90*864e5).toLocaleDateString('ru-RU');
  const save=()=>{const sum=+digits(d.sum),rate=parseFloat(d.rate.replace(',','.')),term=+digits(d.term);if(!sum||!rate||!term)return;onSave({sum,rate,term});setEdit(false)};
  return html`<div class="appr">
    <div class="row" style=${{justifyContent:'space-between'}}><div class="row" style=${{gap:'8px'}}><span class="appr-ic">${ic.badgeCheck(18)}</span><h3>Параметры одобрения</h3></div>
</div>
    ${edit?html`<div class="grid g3">
        <${Field} id="ap-sum" label="Сумма кредита, ₽" value=${(+digits(d.sum)).toLocaleString('ru-RU')} mask="money" suffix="₽" onChange=${x=>setD({...d,sum:digits(x)})}/>
        <${Field} id="ap-rate" label="Ставка, %" value=${d.rate} inputMode="decimal" onChange=${x=>setD({...d,rate:x.replace(/[^\d,.]/g,'').slice(0,5)})}/>
        <${Field} id="ap-term" label="Срок, лет" value=${d.term} mask="years" onChange=${x=>setD({...d,term:x})}/></div>
      <div class="row-btns"><button class="btn outline s" onClick=${()=>setEdit(false)}>Отмена</button><button class="btn primary s" onClick=${save}>Сохранить</button></div>`
    :html`<div class="appr-grid num">
        <div class=${less?'diff':''}><span>Сумма кредита</span><b>${rub(base.sum)}</b>${less&&html`<small>Запрашивали ${rub(req)}</small>`}</div><div><span>Ставка</span><b class="ok">${pct(base.rate)}</b></div>
        <div><span>Срок</span><b>${years(base.term)}</b></div><div><span>Платёж в месяц</span><b>${rub(pay)}</b></div>
        <div><span>Первый взнос</span><b>${rub(f.down)}</b></div><div><span>Решение действует до</span><b>${until}</b></div></div>
      <p class="desc" style=${{fontSize:'12px',margin:0}}>Направляли: ${pct(o.rate)} · ${rub(calc.loanOf(b.name))} · ${years(calc.termOf(b.name))}${b.appr?' · параметры изменены вручную':''}</p>`}
  </div>`;
}
/* Просмотр отправленной анкеты: снимок на момент отправки в банк, по шагам, без возможности править */
const RV_PERSONAL=[['fio','ФИО'],['birthDate','Дата рождения'],['birthPlace','Место рождения'],['gender','Пол'],['citizenship','Гражданство'],['passNum','Паспорт'],['passDate','Когда выдан'],['passCode','Код подразделения'],['passWho','Кем выдан'],['regAddr','Адрес регистрации'],['factAddr','Фактический адрес'],['phone','Телефон'],['email','Почта'],['snils','СНИЛС'],['inn','ИНН']];
const RV_INCOME=[['marital','Семейное положение'],['kids','Несовершеннолетние дети'],['empType','Тип занятости'],['contract','Вид трудового договора'],['proof','Подтверждение дохода'],['income','Основной доход, ₽/мес'],['extraIncome','Дополнительный доход'],['org','Организация'],['orgInn','ИНН организации'],['position','Должность'],['workPhone','Рабочий телефон'],['startDate','Дата начала работы'],['exp5','Стаж за последние 5 лет']];
const rvVal=v=>v==null||v===''||v==='Выберите из списка'||v==='Выберите'?null:String(v);
function RvList({rows}){const r=rows.filter(x=>rvVal(x[1]));return r.length?html`<dl class="rv-dl">${r.map(([k,v])=>html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>`:html`<p class="desc">Не заполнялось</p>`}
function Review(){
  const app=useApp(); const {review,sentSnap,sent}=app; const bank=review.bank&&sentSnap[review.bank]?review.bank:(sent.find(x=>sentSnap[x.name])||{}).name;
  const snap=bank&&sentSnap[bank];
  useEffect(()=>{if(!snap)go('status')},[]);
  if(!snap)return null;
  const step=review.step||'podbor', c=snap.calc[bank]||{}, f=snap.f;
  const back=()=>{app.setStatusBank(bank);go('status')};
  const signName={phone:'На телефоне',paper:'Бумажная версия',screen:'На экране'};
  return html`<${AppHeader}/><main class="wrap">
    <div class="flow-head"><${AppPageHeader} viewBank=${bank} reviewStep=${step}/></div>
    <div class="rv-note">${ic.lock(16)}<span>Анкета, отправленная в ${bank} ${fmtAt(snap.at)} — только просмотр</span></div>
    <div class="layout one"><div class="main-col stack-24">
    ${step==='podbor'&&html`<section class="card pad32 stack-24"><h2 class="sec2">Подбор условий</h2>
      <${RvList} rows=${[['Цель',f.goal],['Программа',f.program],['Регион',f.region],['Стоимость недвижимости',rub(f.price)],['Первый взнос',c.down!=null?rub(c.down):rub(f.down)],['Срок кредита',years(c.term||f.term)],['Сумма кредита',c.loan!=null?rub(c.loan):null],['Ставка',c.rate!=null?pct(c.rate):null],['Платёж в месяц',c.pay!=null?rub(c.pay):null],['Банк',bank]]}/></section>`}
    ${step==='parts'&&snap.people.map(p=>html`<section class="card pad32 stack-24" key=${p.id}><div class="rv-who"><small>${p.role}</small><h2 class="sec2">${p.name||'Участник'}</h2></div>
      <h3 class="rv-h">Персональные данные</h3><${RvList} rows=${RV_PERSONAL.map(([k,l])=>[l,p.a[k]])}/>
      ${p.id==='main'&&html`<${RvList} rows=${[['Паспорт (скан)',snap.files.passport.map(x=>x.name).join(', ')],['СНИЛС (скан)',snap.files.snils.map(x=>x.name).join(', ')]]}/>`}
      <h3 class="rv-h">${p.id==='main'?'Семья и доход':'Доход и работа'}</h3><${RvList} rows=${RV_INCOME.filter(([k])=>p.id==='main'||!['marital','kids'].includes(k)).map(([k,l])=>[l,p.a[k]])}/></section>`)}
    ${step==='signing'&&html`<section class="card pad32 stack-24"><h2 class="sec2">Подписание и отправка</h2>
      <${RvList} rows=${[...snap.people.map(p=>[p.role+' — '+(p.name||''),(signName[p.sign.method]||'—')+(p.sign.status==='signed'?' · подписано':'')]),['Отправлено',fmtAt(snap.at)],['Банки в этой отправке',snap.banks.join(', ')]]}/></section>`}
    </div></div><${ExpertTab}/></main>
    <${BottomBar} primary="Вернуться к статусу" onPrimary=${back}/>`;
}
function Status(){
  const app=useApp(); const {sent,setSent,calc,f,say,setSelected}=app;
  const list=sent.length?sent:[{name:'Абсолют Банк',status:'sent'},{name:'Уралсиб',status:'sent'}];
  const [cur,setCur]=useState(app.statusBank&&list.some(x=>x.name===app.statusBank)?app.statusBank:list[0].name); const [openMail,setOpenMail]=useState(true); const [ans,setAns]=useState(false);
  const [exp,setExp]=useState(null); const [compose,setCompose]=useState(false); const [mails,setMails]=useState({}); const [draft,setDraft]=useState(''); const [att,setAtt]=useState([]);
  const [updated,setUpdated]=useState('сегодня в '+new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}));
  const offer=n=>calc.offers.find(o=>o.name===n)||calc.offers[0];
  const b=list.find(x=>x.name===cur)||list[0]; const o=offer(b.name); const ini=(BANKS.find(x=>x[0]===b.name)||['','??'])[1];
  const refresh=()=>{const idx=list.findIndex(x=>x.status==='sent');setUpdated('только что');
    if(idx<0){say('Новых решений пока нет');return}
    const nl=list.map((x,i)=>i===idx?{...x,status:'approved'}:x);setSent(nl);say(nl[idx].name+': заявка одобрена')};
  const saveAppr=v=>{setSent(list.map(x=>x.name===b.name?{...x,appr:v}:x));say('Параметры одобрения сохранены')};
  const badge=(s,n)=>s==='approved'?html`<${Badge} tone="success">Одобрено<//>`:html`<${Badge} tone="accent">Отправлено<//>`;
  const files=['Анкета и согласие.pdf','Паспорт.pdf','СНИЛС.pdf','Справка о доходах.pdf','Свидетельство.pdf'];
  const myMails=mails[b.name]||[];
  const sendMail=()=>{if(!draft.trim()&&!att.length){say('Напишите текст письма или приложите файл');return}const t=new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
    setMails(m=>({...m,[b.name]:[...(m[b.name]||[]),{text:draft.trim(),t,files:att}]}));setDraft('');setAtt([]);setCompose(false);say('Письмо отправлено в '+b.name)};
  const bankRows=x=>{const ox=offer(x.name),ap=x.appr||(x.status==='approved'?bankDecision(x.name,ox,calc,f,app.parts):null);
    const r=ap?{sum:ap.sum,rate:ap.rate,term:ap.term}:{sum:calc.loanOf(x.name),rate:ox.rate,term:calc.termOf(x.name)};
    return [['Ставка',pct(r.rate)],['Платёж в месяц',rub(annuity(r.sum,r.rate,r.term))],['Сумма кредита',rub(r.sum)],['Срок',years(r.term)],['Первый взнос',rub(f.down)],['Программа',f.program]]};
  const toOther=()=>{setSelected(o=>{const x=new Set(o);list.forEach(q=>x.add(q.name));return x});go('podbor')};
  return html`<${AppHeader}/><main class="wrap">
    <div class="flow-head"><${AppPageHeader} viewBank=${b.name}/></div>
    <${ExpertTab}/>
    ${app.psOpen&&html`<${PrescoreModal} onClose=${()=>app.setPsOpen(false)}/>`}
    <div class="layout">
      <section class="card pad32 stack-24">
        <div class="p-head"><span class="avatar">${ini}</span><div class="tx"><h2>${b.name}</h2><small>Заявка № ${app.dealId} · отправлена ${fmtAt(b.at)}</small></div>${badge(b.status,b.name)}</div>
        ${b.status==='approved'
          ?html`<${ApprovedParams} key=${b.name} b=${b} o=${o} onSave=${saveAppr}/>`
          :html`<div class="cond num"><div><span>Ставка</span><b class="acc">${pct(o.rate)}*</b></div><div><span>Платёж в месяц</span><b>${rub(calc.payOf(o))}</b></div><div><span>Сумма кредита</span><b>${rub(calc.loanOf(b.name))}</b></div><div><span>Срок</span><b>${years(calc.termOf(b.name))}</b></div></div>
            <p class="desc" style=${{fontSize:'12px',marginTop:'-12px'}}>* Направлено по анкете. Окончательные условия подтверждает банк</p>
            <div class="hero-blue"><span class="icon-tile">${ic.clock(24)}</span><h3>Ожидаем решение банка</h3><p>Направленные параметры сохранены. Сумма, ставка и платёж по решению появятся после ответа банка — обычно в течение 1–3 рабочих дней</p></div>`}
        <div class="stack"><div class="row" style=${{justifyContent:'space-between'}}><div class="row" style=${{gap:'8px'}}><span style=${{color:'var(--color-action-primary)'}}>${ic.msg(20)}</span><h3>Переписка с банком</h3></div>
            ${!compose&&html`<button class="link" style=${{display:'inline-flex',alignItems:'center',gap:'6px'}} onClick=${()=>setCompose(true)}>${ic.msg(16)} Написать письмо</button>`}</div>
          ${compose&&html`<div class="compose">
            <p class="desc" style=${{fontSize:'13px',margin:0}}><b style=${{color:'var(--color-text-primary)'}}>Кому:</b> ${b.name} · ${app.recipsOf(b.name).join(', ')}<br/><b style=${{color:'var(--color-text-primary)'}}>Тема:</b> Re: Новая заявка на ипотеку № ${app.dealId}</p>
            <label class="field ta" for="mail-text"><span class="lab">Текст письма</span><textarea id="mail-text" rows="4" placeholder="Например: направляем дополнительные документы по заявке" value=${draft} onInput=${e=>setDraft(e.target.value)}></textarea></label>
            <${UploadZone} id="mail-att" title="Вложения" multiple onFiles=${fs=>setAtt(o=>[...o,...fs.map(fileObj)])}/>
            ${att.length?html`<div class="grid g2">${att.map((x,i)=>html`<${FileItem} f=${x} onRemove=${()=>setAtt(o=>o.filter((_,j)=>j!==i))}/>`)}</div>`:null}
            <div class="row-btns"><button class="btn outline s" onClick=${()=>{setCompose(false);setDraft('');setAtt([])}}>Отмена</button><button class="btn primary s" onClick=${sendMail}>${ic.send(16)} Отправить</button></div></div>`}
          ${myMails.slice().reverse().map(m=>html`<div class="mail"><div class="row" style=${{flexWrap:'nowrap'}}><span class="icon-tile">${ic.send(18)}</span><div style=${{flex:1}}><b style=${{fontSize:'14px'}}>Письмо в банк</b><div class="desc" style=${{fontSize:'12px'}}>Дмитрий Сорокин</div></div><span class="desc" style=${{fontSize:'12px'}}>${m.t}</span></div>
            <div class="mail-body">${m.text&&html`<p style=${{whiteSpace:'pre-wrap'}}>${m.text}</p>`}${m.files&&m.files.length?html`<div class="mail-att">${m.files.map(x=>html`<span class="mail-chip">${ic.clip(14)} ${x.name} <small>${x.size}</small></span>`)}</div>`:null}</div></div>`)}
          <div class="mail"><button class="row" style=${{flexWrap:'nowrap',width:'100%',textAlign:'left'}} onClick=${()=>setOpenMail(!openMail)} aria-expanded=${openMail}>
              <span class="icon-tile">${ic.send(18)}</span><div style=${{flex:1}}><b style=${{fontSize:'14px'}}>Письмо с заявкой</b><div class="desc" style=${{fontSize:'12px'}}>Исходный пакет и направленные условия</div></div><span class="desc" style=${{fontSize:'12px'}}>${fmtAt(b.at).split(', ')[1]}</span><span class=${'cp-chev'+(openMail?' up':'')}>${ic.chev(18)}</span></button>
            ${openMail&&html`<div class="mail-body"><p><b>Получатели:</b> ${app.recipsOf(b.name).join(', ')}</p><p><b>Тема:</b> Новая заявка на ипотеку № ${app.dealId}</p>
              <${Alert} type="warning" title="Не меняйте тему письма и отвечайте через «Ответить всем»">Так ответ банка не потеряется и мы быстрее его обработаем<//>
              <p>Добрый день! Просим рассмотреть новую заявку на ипотеку № ${app.dealId} и отправить результат рассмотрения ответным письмом. Документы по заявке во вложении</p>
              <p class="desc">С уважением, ООО «Сделка.РФ», Дмитрий Сорокин, +7 900 000-00-00</p></div>
              <b style=${{fontSize:'13px'}}>Вложения · ${files.length}</b><div class="grid g2">${files.map(n=>html`<${FileItem} f=${{name:n}} owner="Иванов Иван Иванович"/>`)}</div>`}</div>
          <button class="collapse" onClick=${()=>setAns(!ans)} aria-expanded=${ans}><b>Ответ банка</b>${b.status==='approved'?html`<${Badge} tone="success">Получен<//>`:html`<span class="badge" style=${{background:'var(--color-warning-bg)',color:'var(--color-warning-text)'}}><span class="dot"></span>Ожидаем</span>`}</button>
          ${ans&&html`<div class="mail-body">${b.status==='approved'?html`<p>Заявка одобрена. Ставка ${pct(o.rate-0.4)}, сумма ${rub(bankDecision(b.name,o,calc,f,app.parts).sum)}, срок ${years(calc.termOf(b.name))}. Решение действует 90 дней</p>`:html`<p class="desc">Ответа пока нет. Нажмите «Обновить статусы», чтобы проверить</p>`}</div>`}
        </div></section>
      <aside class="side">
        <div class="row" style=${{justifyContent:'space-between',flexWrap:'nowrap'}}><span class="desc" style=${{fontSize:'12px'}}>Статусы обновлены<br/>${updated}</span><button class="btn outline s" onClick=${refresh}>${ic.refresh(16)} Обновить статусы</button></div>
        ${list.map(x=>{const ox=offer(x.name),open=exp===x.name;return html`<div class=${'bank-pick'+(x.name===cur?' on':'')} key=${x.name}>
          <button class="bp-main" onClick=${()=>setCur(x.name)} aria-pressed=${x.name===cur}>
            <div class="hd"><span class="avatar">${(BANKS.find(q=>q[0]===x.name)||['','??'])[1]}</span><b>${x.name}</b>${badge(x.status,x.name)}</div>
            <small>Отправлено ${fmtAt(x.at)}</small></button>
          <button class="bp-toggle" onClick=${()=>setExp(open?null:x.name)} aria-expanded=${open}><span>Параметры кредита</span><span class=${'cp-chev'+(open?' up':'')}>${ic.chev(16)}</span></button>
          ${open&&html`<dl class="cp-rows bp-rows num">${bankRows(x).map(([t,v])=>html`<dt>${t}</dt><dd>${v}</dd>`)}</dl>`}
        </div>`})}
        ${app.draftBanks().map(n=>{const ox=offer(n),ini2=(BANKS.find(q=>q[0]===n)||['','??'])[1];return html`<button class="bank-draft" key=${n} onClick=${()=>go(app.mortgageRoute())}>
          <span class="avatar">${ini2}</span><span class="tx"><b>${n}</b><small>${pct(ox.rate)} · новая заявка</small></span><span class="pk-tag fill">Заполняем</span><span class="pk-go">${ic.chevR(16)}</span></button>`})}
        <button class="btn outline full" onClick=${toOther}>${ic.plus(16)} Отправить в другой банк</button>
      </aside></div></main>
    <${BottomBar} left=${`Заявка № ${app.dealId} · отправлена в ${list.length} ${plural(list.length,'банк','банка','банков')}`} primary="Ипотечные заявки" onPrimary=${()=>go('')}/>`;
}
/* ---------- client upload ---------- */
function Client(){
  const {say}=useApp();
  const [docs,setDocs]=useState({passport:[],snils:[]}); const [co,setCo]=useState(false); const [sent,setSentC]=useState(false); const [later,setLater]=useState(false); const v=useValidation();
  const count=(docs.passport.length?1:0)+(docs.snils.length?1:0);
  const submit=()=>{if(v.run({any:!count?'Добавьте хотя бы один документ — паспорт или СНИЛС. Остальное можно дослать позже по этой же ссылке':''})){setSentC(true)}};
  const add=k=>fs=>{setDocs(o=>({...o,[k]:[...o[k],...fs.map(fileObj)]}));v.clear('any')};
  return html`<header class="client-head"><div class="wrap" style=${{maxWidth:'824px'}}><span class="logo">сделка.рф</span><span class="vdiv"></span><span class="desc" style=${{flex:1}}>Заявка на ипотеку</span><a class="link" href="#" onClick=${e=>{e.preventDefault();say('Помощь — вне прототипа')}}>Помощь</a></div></header>
  <main class="client-wrap">
    <section class="c-hero"><div class="tx"><div><${Badge} tone="accent">Заявка № 69670348<//></div><h1>${sent?'Документы отправлены брокеру':later?'Хорошо, загрузите документы позже':'Загрузите документы для ипотечной анкеты'}</h1>
      <p class="desc">${sent?'Дмитрий Сорокин проверит их и свяжется с вами. Если чего-то не хватит, мы пришлём новую ссылку':later?'Ссылка из письма действует 14 дней. Брокер получил уведомление, что документы будут позже':'Ваш брокер подготовил предложение по стандартной ипотеке. Осталось загрузить документы — это займёт пару минут'}</p></div>
      <svg class="ill" width="200" height="160" viewBox="0 0 220 176" fill="none" aria-hidden="true"><circle cx="112" cy="90" r="78" fill="#fff" fill-opacity=".7"/><rect x="44" y="40" width="96" height="120" rx="12" transform="rotate(-8 44 40)" fill="#fff" stroke="#c3d3f7" stroke-width="2"/><rect x="72" y="30" width="96" height="120" rx="12" fill="#fff" stroke="#c3d3f7" stroke-width="2"/><rect x="88" y="50" width="40" height="8" rx="4" fill="#0c2ad0"/><rect x="88" y="68" width="64" height="6" rx="3" fill="#d6e4f5"/><rect x="88" y="82" width="56" height="6" rx="3" fill="#d6e4f5"/><rect x="88" y="96" width="62" height="6" rx="3" fill="#d6e4f5"/><circle cx="168" cy="132" r="26" fill=${sent?'#26795d':'#0c2ad0'}/>${sent?html`<path d="M157 132l8 8 15-16" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`:html`<path d="M168 144v-22M159 130l9-9 9 9" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`}</svg></section>
    ${!sent&&!later&&html`<section class="card stack">
      <div class="row" style=${{justifyContent:'space-between'}}><div><h2>Документы</h2><p class="desc" style=${{fontSize:'13px'}}>Можно отправить часть сейчас и дополнить позднее</p></div><b class="desc num">${count} из 2</b></div>
      <div class="progress"><i style=${{width:(count/2*100)+'%'}}></i></div>
      <div class="grid g2"><div class="stack" style=${{gap:'12px'}}><${UploadZone} id="c-pass" title="Паспорт РФ" error=${!!v.errs.any} onFiles=${add('passport')}/>${docs.passport.map((f,i)=>html`<${FileItem} f=${f} onRemove=${()=>setDocs(o=>({...o,passport:o.passport.filter((_,j)=>j!==i)}))}/>`)}</div>
        <div class="stack" style=${{gap:'12px'}}><${UploadZone} id="c-snils" title="СНИЛС" error=${!!v.errs.any} onFiles=${add('snils')}/>${docs.snils.map((f,i)=>html`<${FileItem} f=${f} onRemove=${()=>setDocs(o=>({...o,snils:o.snils.filter((_,j)=>j!==i)}))}/>`)}</div></div>
      <${Switch} checked=${co} onChange=${setCo} label="Будет участвовать созаёмщик"/>
      ${co&&html`<${Alert} title="Ссылка для созаёмщика">После отправки мы пришлём отдельную ссылку, чтобы созаёмщик загрузил свои документы<//>`}
</section>`}
    <section class="card"><div class="row" style=${{flexWrap:'nowrap'}}><span class="avatar">ДС</span><div style=${{flex:1}}><b>Дмитрий Сорокин</b><div class="desc" style=${{fontSize:'13px'}}>Ваш ипотечный брокер · ООО «Сделка.РФ»</div></div><b class="num" style=${{color:'var(--color-action-primary)',userSelect:'all'}}>+7 900 000-00-00</b></div></section>
    <p class="secure">${ic.shield(16)} Документы передаются по защищённому соединению и доступны только вашему брокеру</p>
    <p class="secure"><a class="link" href="#status">← Вернуться в кабинет брокера</a></p>
  </main>
  ${sent||later?html`<${BottomBar} narrow left=${sent?'Документы у брокера':'Ссылка действует 14 дней'} primary="Загрузить ещё документы" onPrimary=${()=>{setSentC(false);setLater(false)}}/>`
    :html`<${BottomBar} narrow alert=${v.errs.any&&html`<${Alert} type="warning" title="Пока нечего отправлять">${v.errs.any}<//>`} left=${`Загружено ${count} из 2`} secondary="Передам документы позже" onSecondary=${()=>setLater(true)} primary="Отправить документы" onPrimary=${submit}/>`}`;
}

/* ---------- root ---------- */

/* ================= Легаси: обзор.сделка.рф =================
   Листинг и карточка сделки живут на существующей платформе. Наш процесс стартует из карточки сделки
   по сервису «Ипотека»: физлица уже заведены в карточке, их данные приходят в подбор, прескоринг и анкету */
/* Карточка физлица на платформе (как в их форме): ФИО, пол, дата и место рождения, семейное положение (в браке / нет),
   телефон, почта, паспорт РФ (серия, номер, когда выдан, код, кем выдан, скан), адрес регистрации, ИНН + скан, СНИЛС + скан.
   Детей, смены ФИО, фактического адреса и прошлых паспортов в карточке нет — их всегда спрашиваем в анкете.
   Карточки заполнены по-разному: от «ФИО и паспорт для прескоринга» до почти полной */
const CARD_FIELDS=[['fio','ФИО'],['gender','Пол'],['birthDate','Дата рождения'],['birthPlace','Место рождения'],['maritalL','Семейное положение'],['phone','Телефон'],['email','Email'],
  ['passNum','Серия и номер паспорта'],['passDate','Когда выдан'],['passCode','Код подразделения'],['passWho','Кем выдан'],['regAddr','Адрес регистрации'],['inn','ИНН'],['snils','СНИЛС']];
const CARD_DOCS=[['passport','Скан паспорта'],['inn','Скан ИНН'],['snils','Скан СНИЛС']];
const doc=(n,sz)=>[{name:n,size:sz}];
const LEGACY_PEOPLE=[
  {id:'p1',score:902,kind:'ok',sex:'Мужской',ep:'до 11.02.2030 (SIGN.ME)',
    card:{...PASSPORT_DATA,gender:'Мужской',maritalL:'Состоит в браке',phone:'+7 (900) 123-45-67',email:'ivanov@example.com',inn:'771234567890',snils:'123-456-789 01'},
    docs:{passport:doc('Паспорт.pdf','1,8 МБ'),inn:doc('ИНН.pdf','0,3 МБ'),snils:doc('СНИЛС.pdf','0,4 МБ')}},
  {id:'p2',score:744,kind:'fine',sex:'Женский',ep:null,
    card:{fio:CO_PASSPORT.fio,gender:'Женский',birthDate:CO_PASSPORT.birthDate,birthPlace:CO_PASSPORT.birthPlace,phone:'+7 (900) 765-43-21',email:'m.ivanova@example.com',
      passNum:CO_PASSPORT.passNum,passDate:CO_PASSPORT.passDate,passCode:CO_PASSPORT.passCode,passWho:CO_PASSPORT.passWho},
    docs:{passport:doc('Паспорт.pdf','2,1 МБ'),inn:[],snils:[]}},
  {id:'p3',score:815,kind:'ok',sex:'Мужской',ep:'до 11.02.2030 (SIGN.ME)',card:{fio:'Тестовый Покупатель Покупатьевич',passNum:'0001 010101'},docs:{passport:[],inn:[],snils:[]}},
  {id:'p4',score:968,kind:'ok',sex:'Женский',ep:null,
    card:{fio:'Смирнова Анна Сергеевна',gender:'Женский',birthDate:'12.05.1992',birthPlace:'г. Екатеринбург',maritalL:'Не состоит в браке',phone:'+7 (912) 555-12-34',
      passNum:'4511 654321',passDate:'20.05.2012',passCode:'660-003',passWho:'ГУ МВД России по Свердловской области',regAddr:'г. Екатеринбург, ул. Малышева, д. 5, кв. 12'},
    docs:{passport:[],inn:[],snils:[]}},
  {id:'p5',score:655,kind:'fine',sex:'Женский',ep:null,card:{fio:'Горская Елена Сергеевна',passNum:'6510 778899'},docs:{passport:[],inn:[],snils:[]}}];
/* верхние поля для списков — из карточки */
LEGACY_PEOPLE.forEach(p=>Object.defineProperties(p,{fio:{get(){return this.card.fio}},birthDate:{get(){return this.card.birthDate||''}},passNum:{get(){return this.card.passNum||''}}}));
const has=(o,k)=>o[k]!=null&&String(o[k]).trim()!=='';
const cardFill=p=>{const n=CARD_FIELDS.filter(([k])=>has(p.card,k)).length+CARD_DOCS.filter(([k])=>p.docs[k].length).length;return n/(CARD_FIELDS.length+CARD_DOCS.length)};
const levelOf=p=>{const f=cardFill(p);return f<0.3?['Минимальная',1]:f<0.85?['Частичная',2]:['Почти полная',3]};
const PERSONAL_REQ=['fio','birthDate','birthPlace','passNum','passDate','passCode','passWho','regAddr','phone','snils','email'];
/* какие шаги анкеты закрыты карточкой: персональные — если есть все поля и скан паспорта; семья — никогда (детей в карточке нет) */
const cardSteps=p=>({personal:PERSONAL_REQ.every(k=>has(p.card,k))&&p.docs.passport.length>0,family:false});
const todoOf=(p,isMain)=>{const c=cardSteps(p);return [!c.personal&&(PERSONAL_REQ.some(k=>has(p.card,k)&&k!=='fio'&&k!=='passNum')?'недостающие персональные данные':'персональные данные'),isMain&&(has(p.card,'maritalL')?'детей':'семью'),'доход и образование'].filter(Boolean)};
const personOf=id=>LEGACY_PEOPLE.find(p=>p.id===id);
const shortFio=f=>{const [l,n='',m='']=f.split(' ');return l+' '+(n?n[0]+'. ':'')+(m?m[0]+'.':'')};
const LEGACY_DEALS=[
  {id:'L-2611',parts:['p1','p2'],obj:'',contract:'',svc:{И:'on'},created:'25.11.26'},
  {id:'L-2610',parts:['p4','p5'],obj:'',contract:'',svc:{И:'on'},created:'25.11.26'},
  {id:'L-2609',parts:['p3'],obj:'',contract:'',svc:{И:'on'},created:'25.11.26'},
  {id:'L-2602',parts:['p3'],obj:'',contract:'',svc:{И:'done'},created:'02.11.26'},
  {id:'L-2584',parts:[],obj:'',contract:'ДДУ 56|от 12.06.2026',svc:{И:'done'},created:'20.08.26',lkp:true},
  {id:'L-2571',parts:['p3'],obj:'г Москва, поселок Коммунарка|г Екатеринбург, ул. Профсоюзная, 1, «Жилой Комплекс №1»',contract:'',svc:{},created:'29.07.26',lkp:true,org:true}];
const SERVICES=['Ипотека','Подписание документов','Аккредитив','Счёт эскроу','Безопасные расчеты','Массовая регистрация','Регистрация'];

/* рейтинг участников уже посчитан на платформе при оформлении сделки — приходит вместе с карточками физлиц */
const cardPrescore=ppl=>({date:new Date(Date.now()-2*864e5).toLocaleDateString('ru-RU'),banks:null,total:null,score:ppl[0].score,
  people:ppl.map((p,i)=>{const rep=psReport(p.kind);const [ser,num]=p.passNum.split(' ');
    return {pid:i?p.id:'main',name:p.fio,role:i?'Созаёмщик'+(ppl.length>2?' '+i:''):'Заёмщик',passport:p.passNum,score:p.score,report:rep,checks:psFlags(rep),form:{last:'',first:'',middle:'',series:ser,number:num,docs:[]}}})});
function ScreensMenu(){
  const [open,setOpen]=useState(false); const ref=useRef(); const route=useRoute(); const {devJump}=useApp();
  useOutside(ref,()=>setOpen(false),open);
  return html`<div class="anchor pop-right" ref=${ref}><button class="icon-btn" aria-label="Экраны прототипа" aria-expanded=${open} onClick=${()=>setOpen(!open)}>${ic.help(20)}</button>
    ${open&&html`<div class="pop screens" style=${{minWidth:'280px'}}><small>Экраны прототипа</small>${SCREENS.map(([h,n])=>html`<a href=${'#'+h} class=${route===h?'on':''} onClick=${e=>{e.preventDefault();setOpen(false);devJump(h)}}>${n}</a>`)}<small>Для просмотра: предыдущие шаги заполнятся демо-данными</small></div>`}</div>`;
}
function LegacyHeader({title}){
  const {newDeal}=useApp();
  return html`<div class="lg-note" role="note">${ic.info(14)} Существующая платформа · обзор.сделка.рф — листинг и карточка сделки остаются там</div>
  <header class="lg-head"><div class="lg-wrap">
    <button class="lg-burger" aria-label="Все сделки" onClick=${()=>go('')}>${ic.menu(22)}</button>
    <a class="lg-logo" href="#" onClick=${e=>{e.preventDefault();go('')}}>сделка.рф</a><span class="lg-crumb">${ic.chevR(20)}</span><span class="lg-title">${title}</span>
    <span class="lg-sp"></span>
    <button class="lg-btn primary" onClick=${newDeal}>Новая сделка</button>
    <span class="lg-org"><b>ООО «Сделка.РФ»</b>Дмитрий Сорокин</span>
    <${ScreensMenu}/><button class="lg-ic" aria-label="Выйти" onClick=${()=>{}}>${ic.logout(22)}</button>
  </div></header>`;
}
function LegacyList(){
  const {openDeal,ldeal}=useApp(); const [q,setQ]=useState('');
  const rows=LEGACY_DEALS.map(d=>d.id===ldeal.id?{...d,parts:ldeal.parts,svc:ldeal.mortgage?{...d.svc,И:'on'}:d.svc}:d);
  const list=rows.filter(d=>!q||d.parts.map(personOf).some(p=>p.fio.toLowerCase().includes(q.toLowerCase())));
  return html`<div class="lg"><${LegacyHeader} title="Все сделки"/>
    <div class="lg-bar"><div class="lg-wrap"><label class="lg-search">${ic.search(20)}<input placeholder="Поиск" value=${q} onInput=${e=>setQ(e.target.value)} aria-label="Поиск сделок"/></label></div></div>
    <div class="lg-wrap lg-tablewrap"><table class="lg-table"><thead><tr><th>Покупатель и продавец</th><th>Объект недвижимости</th><th>Договор</th><th>Сервисы</th><th>Создана</th></tr></thead>
      <tbody>${list.map(d=>{const ps=d.parts.map(personOf);const [o1,o2]=(d.obj||'').split('|');const [c1,c2]=(d.contract||'').split('|');return html`<tr key=${d.id} onClick=${()=>openDeal(d.id)} tabindex="0" onKeyDown=${e=>e.key==='Enter'&&openDeal(d.id)}>
        <td>${ps.length?html`<b>${shortFio(ps[0].fio)}</b>${ps.length>1&&html` <span class="lg-more">+${ps.length-1}</span>`}${d.org&&html`<small>↰ ООО «Сделка.РФ»</small>`}`:html`<span class="lg-mute">Не указан</span>`}</td>
        <td>${o1?html`<b>${o1}</b><small>${o2}</small>`:html`<span class="lg-mute">Не указан</span>`}</td>
        <td>${c1?html`<b>${c1}</b><small>${c2}</small>`:html`<span class="lg-mute">Не указан</span>`}</td>
        <td><span class="lg-svc">${['И','А','Э','Р'].map(k=>html`<i class=${d.svc[k]||''} title=${{И:'Ипотека',А:'Аккредитив',Э:'Эскроу',Р:'Регистрация'}[k]}>${k}</i>`)}</span></td>
        <td class="lg-date">${d.created}${d.lkp&&html`<span class="lg-lkp">ЛКП</span>`}</td></tr>`})}</tbody></table></div></div>`;
}
function LegacyDeal(){
  const app=useApp(); const {ldeal,setLdeal,say,dealId}=app;
  const [q,setQ]=useState(''); const [focus,setFocus]=useState(false); const [adding,setAdding]=useState(!ldeal.parts.length); const [start,setStart]=useState(false); const [editP,setEditP]=useState(null);
  const box=useRef(); useOutside(box,()=>setFocus(false),focus);
  const ps=ldeal.parts.map(personOf);
  const found=LEGACY_PEOPLE.filter(p=>!ldeal.parts.includes(p.id)&&(!q||p.fio.toLowerCase().includes(q.toLowerCase())));
  const pick=p=>{setLdeal(o=>({...o,parts:[...o.parts,p.id]}));setQ('');setFocus(false);setAdding(false)};
  const ready=ps.length>0;
  const onMortgage=()=>{if(!ready){say('Сначала добавьте участника сделки');return}if(ldeal.mortgage){go(app.mortgageRoute());return}
    /* один участник — сразу заёмщик; несколько — спрашиваем, кто заёмщик, остальные — созаёмщики (до 4 человек в заявке) */
    const pp=ps.slice(0,4);if(pp.length>1){setPickMain(pp[0].id);return}app.startMortgage(pp)};
  const [pickMain,setPickMain]=useState(null);
  return html`<div class="lg"><${LegacyHeader} title="Карточка сделки"/>
    <div class="lg-card"><div class="lg-main">
      <h1 class="lg-h1">Карточка сделки</h1>
      ${(ldeal.id!=='new'||ps.length>0)&&html`<p class="lg-meta"><span>Создал <a>Д. Сорокин</a>, ООО «Сделка.РФ»</span><span>${ldeal.created}</span><span class="lg-status">Открыта ${ic.chev(16)}</span></p>`}
      <h2 class="lg-cap">Доступ в личный кабинет покупателя ${ic.info(18)}</h2>
      <div class="lg-input">${ic.search(22)}<span>Найдите и выберите ЛПР или <a>создайте нового</a></span></div>
      <h2 class="lg-cap">Участники сделки</h2>
      ${ps.map(p=>html`<div class="lg-person" key=${p.id}><span class="lg-ava">${p.fio.split(' ').slice(0,2).map(x=>x[0]).join('')}</span>
        <div class="lg-pt"><b>${p.fio}</b><span>Дата рождения: ${p.birthDate||'не указана'}</span><span>Паспорт: ${p.passNum}</span>${p.ep&&html`<span class="lg-ep">${ic.key(12)} Есть ЭП (${p.ep})</span>`}</div>
        <span class="lg-acts"><button aria-label="Выпуск ЭП" onClick=${()=>say('Выпуск ЭП — функция существующей платформы')}>${ic.key(22)}</button><button aria-label="Редактировать карточку физлица" onClick=${()=>setEditP(p)}>${ic.edit(22)}</button>
          <button class="del" aria-label="Удалить участника" onClick=${()=>setLdeal(o=>({...o,parts:o.parts.filter(x=>x!==p.id)}))}>${ic.trash(22)}</button></span></div>`)}
      ${adding||!ps.length?html`<div class="lg-pick" ref=${box}><label class=${'lg-input'+(focus?' on':'')}>${ic.search(22)}<input value=${q} onFocus=${()=>setFocus(true)} onInput=${e=>{setQ(e.target.value);setFocus(true)}} placeholder="Найдите и выберите покупателя из базы или создайте нового" aria-label="Поиск участника"/></label>
          ${focus&&html`<div class="lg-drop" role="listbox">${found.map(p=>html`<button role="option" onClick=${()=>pick(p)}>${p.fio}${p.birthDate?' • '+p.birthDate:''}</button>`)}${!found.length&&html`<p class="lg-mute">Никого не нашли</p>`}
            <div class="lg-drop-f"><button onClick=${()=>say('Создание физлица — функция существующей платформы')}>Создать нового покупателя</button></div></div>`}</div>`
        :html`<button class="lg-add" onClick=${()=>setAdding(true)}><span>${ic.plus(22)}</span>Добавить ещё одного участника сделки</button>`}
      <h2 class="lg-cap">Объект недвижимости</h2>
      <div class="lg-input">${ic.search(22)}<span>Найдите и выберите строительную площадку или <a>создайте новую</a></span></div>
      <h2 class="lg-cap">Договор и допсоглашения</h2>
      <button class="lg-add" onClick=${()=>say('Договоры — функция существующей платформы')}><span>${ic.plus(22)}</span>Добавить договор</button>
    </div>
    <aside class="lg-side"><button class="lg-x" aria-label="Закрыть карточку" onClick=${()=>go('')}>${ic.x(22)}</button>
      ${SERVICES.map((n,i)=>html`<button class=${'lg-svc-tile'+(ready?'':' off')} disabled=${!ready} onClick=${()=>i===0?onMortgage():say(n+' — сервис существующей платформы')}><b>${n}</b>${ready&&html`<span class="lg-plus">${ic.plus(22)}</span>`}</button>`)}
    </aside></div>
    ${start&&html`<${MortgageStart} people=${ps} onClose=${()=>setStart(false)}/>`}
    ${pickMain&&html`<${BorrowerPick} people=${ps.slice(0,4).map(p=>({pid:p.id,name:p.fio,score:p.score}))} value=${pickMain} onChange=${setPickMain}
      onClose=${()=>setPickMain(null)} backLabel="Отмена" onBack=${()=>setPickMain(null)}
      onDone=${()=>{const pp=ps.slice(0,4),m=pp.find(p=>p.id===pickMain);setPickMain(null);app.startMortgage([m,...pp.filter(p=>p!==m)])}}/>`}
    ${editP&&html`<${PersonCard} p=${editP} onClose=${()=>setEditP(null)} onSave=${(card,docs)=>{editP.card=card;editP.docs=docs;setLdeal(o=>({...o}));setEditP(null);say('Карточка физлица сохранена')}}/>`}</div>`;
}
/* Карточка физлица на платформе — их форма: быстрое заполнение по сканам, персональная информация, семейное положение,
   контакты, паспорт РФ, адрес, ИНН, СНИЛС. Здесь же видно, насколько карточка заполнена */
function PersonCard({p,onClose,onSave}){
  const {say}=useApp();
  const [c,setC]=useState({...p.card}); const [d,setD]=useState({passport:[...p.docs.passport],inn:[...p.docs.inn],snils:[...p.docs.snils]});
  const [fio0,fio1,fio2]=(c.fio||'').split(' ');
  const setFio=(i,v)=>{const parts=[fio0||'',fio1||'',fio2||''];parts[i]=v.trim();setC(o=>({...o,fio:parts.join(' ').trim()}))};
  const set=k=>v=>setC(o=>({...o,[k]:v}));
  const demo=p.id==='p2'?CO_PASSPORT:PASSPORT_DATA;
  const upPass=fs=>{if(!fs.length)return;setD(o=>({...o,passport:fs.map(fileObj)}));const fill={};['birthDate','birthPlace','passNum','passDate','passCode','passWho','regAddr'].forEach(k=>{if(!has(c,k))fill[k]=demo[k]});
    setC(o=>({...o,...fill}));say('Паспорт распознан — пустые поля заполнены')};
  const upSnils=fs=>{if(!fs.length)return;setD(o=>({...o,snils:fs.map(fileObj)}));if(!has(c,'snils'))setC(o=>({...o,snils:'234-567-890 12'}));say('СНИЛС распознан')};
  const tmp={card:c,docs:d}; const pct=Math.round(cardFill(tmp)*100);
  const F=(k,label,o={})=>html`<${Field} id=${'pc-'+k} label=${label} value=${c[k]||''} mask=${o.mask} placeholder=${o.ph} inputMode=${o.im} onChange=${set(k)}/>`;
  const Seg=(k,items)=>html`<div class="ms-seg pc-seg" role="radiogroup">${items.map(x=>html`<button role="radio" aria-checked=${c[k]===x} class=${c[k]===x?'on':''} onClick=${()=>set(k)(x)}>${x}</button>`)}</div>`;
  return html`<div class="overlay" onMouseDown=${e=>{if(e.target===e.currentTarget)onClose()}}><div class="modal wide lg-pcard" role="dialog" aria-modal="true" aria-labelledby="pc-t">
    <div class="lg-pcard-h"><div><h2 id="pc-t">Карточка физлица</h2></div><button class="close" onClick=${onClose} aria-label="Закрыть">${ic.x(18)}</button></div>
    <div class="lg-pcard-b">
      <section><h3 class="lg-cap">Быстрое заполнение</h3><p class="desc">Загрузите скан паспорта РФ — персональные и паспортные данные распознаются и подставятся автоматически. Аналогично со СНИЛС. Паспорт иностранного гражданина автоматически не распознаётся. Если скана нет, введите данные вручную</p>
        <div class="grid g2"><div class="stack" style=${{gap:'8px'}}><${UploadZone} id="pc-up-pass" title="Скан паспорта РФ" limits="PDF или JPG, макс. 10 МБ" onFiles=${upPass}/>${d.passport.map(f=>html`<${FileItem} f=${f} onRemove=${()=>setD(o=>({...o,passport:[]}))}/>`)}</div>
          <div class="stack" style=${{gap:'8px'}}><${UploadZone} id="pc-up-snils" title="Скан СНИЛС" limits="PDF или JPG, макс. 10 МБ" onFiles=${upSnils}/>${d.snils.map(f=>html`<${FileItem} f=${f} onRemove=${()=>setD(o=>({...o,snils:[]}))}/>`)}</div></div></section>
      <section><h3 class="lg-cap">Персональная информация</h3>
        <div class="grid g3"><${Field} id="pc-l" label="Фамилия" value=${fio0||''} mask="name" onChange=${v=>setFio(0,v)}/><${Field} id="pc-f" label="Имя" value=${fio1||''} mask="name" onChange=${v=>setFio(1,v)}/><${Field} id="pc-m" label="Отчество" value=${fio2||''} mask="name" onChange=${v=>setFio(2,v)}/></div>
        <div class="pc-row"><span class="pc-lab">Пол</span>${Seg('gender',['Мужской','Женский'])}</div>
        <div class="grid g2">${F('birthDate','Дата рождения',{mask:'date',ph:'дд.мм.гггг',im:'numeric'})}${F('birthPlace','Место рождения')}</div></section>
      <section><h3 class="lg-cap">Семейное положение</h3>${Seg('maritalL',['Состоит в браке','Не состоит в браке'])}
        <p class="hint">При «Не состоит в браке» в пакет документов для регистрации добавится заявление об отсутствии супруга</p></section>
      <section><h3 class="lg-cap">Контакты</h3><p class="hint">Указывайте реальные контактные данные — к ним будет привязана ЭП. Номер телефона должен принадлежать российскому оператору</p>
        <div class="grid g2">${F('phone','Номер телефона',{mask:'phone',ph:'+7 (000) 000-00-00',im:'tel'})}${F('email','Email',{mask:'email',ph:'name@example.com',im:'email'})}</div></section>
      <section><h3 class="lg-cap">Паспорт РФ</h3>
        <${Checkbox} showLabel checked=${!!c.foreign} onChange=${v=>set('foreign')(v)} label="Использовать паспорт иностранного гражданина"/>
        <div class="grid g3">${F('passNum','Серия и номер',{mask:'pass',ph:'0000 000000',im:'numeric'})}${F('passDate','Когда выдан',{mask:'date',ph:'дд.мм.гггг',im:'numeric'})}${F('passCode','Код подразделения',{mask:'code',ph:'000-000',im:'numeric'})}</div>
        ${F('passWho','Кем выдан')}</section>
      <section><h3 class="lg-cap">Адрес регистрации</h3>${F('regAddr','Адрес из справочника',{ph:'Регион • Населённый пункт • Улица • Дом • Квартира'})}<p class="hint">Если в подсказке нет адреса, выберите ближайший</p></section>
      <section><h3 class="lg-cap">ИНН</h3><div class="grid g2">${F('inn','ИНН',{mask:'inn12',im:'numeric'})}<div class="stack" style=${{gap:'8px'}}><${UploadZone} id="pc-up-inn" title="Скан ИНН" limits="Бланк ИНН или скриншот с сайта ФНС/Госуслуг" onFiles=${fs=>fs.length&&setD(o=>({...o,inn:fs.map(fileObj)}))}/>${d.inn.map(f=>html`<${FileItem} f=${f} onRemove=${()=>setD(o=>({...o,inn:[]}))}/>`)}</div></div>
        <p class="hint">Для ускорения проверки СМЭВ рекомендуем приложить бланк ИНН или скриншот с номером и ФИО</p></section>
      <section><h3 class="lg-cap">СНИЛС</h3><div class="grid g2">${F('snils','СНИЛС',{mask:'snils',ph:'000-000-000 00',im:'numeric'})}<div></div></div></section>
    </div>
    <div class="modal-act"><button class="btn outline" onClick=${onClose}>Отмена</button><button class="btn primary" onClick=${()=>onSave(c,d)}>Сохранить</button></div></div></div>`;
}
/* Запуск ипотеки из карточки сделки: кто из участников заёмщик, кто созаёмщик (до 4 человек в заявке) */
function MortgageStart({people,onClose}){
  const {startMortgage}=useApp();
  const [roles,setRoles]=useState(()=>Object.fromEntries(people.map((p,i)=>[p.id,i===0?'main':i<4?'co':'none'])));
  const setRole=(id,r)=>setRoles(o=>{const n={...o};if(r==='main')Object.keys(n).forEach(k=>{if(n[k]==='main')n[k]='co'});n[id]=r;return n});
  const cnt=Object.values(roles).filter(r=>r!=='none').length, hasMain=Object.values(roles).includes('main');
  const err=!hasMain?'Выберите заёмщика':cnt>4?'В ипотечной заявке — до 4 участников: заёмщик и до 3 созаёмщиков':'';
  return html`<${ModalShell} title="Ипотека по сделке" sub="Данные участников возьмём из карточки сделки — заново вводить не нужно" onClose=${onClose}>
    <div class="stack">${people.map(p=>html`<div class="ms-row" key=${p.id}><span class="avatar">${p.fio.split(' ').slice(0,2).map(x=>x[0]).join('')}</span>
      <div class="ms-t"><b>${p.fio}</b><small>Карточка: ${levelOf(p)[0].toLowerCase()}, ${Math.round(cardFill(p)*100)}% · в анкете: ${todoOf(p,roles[p.id]==='main').join(', ')}</small></div>
      <div class="ms-seg" role="radiogroup" aria-label=${'Роль: '+p.fio}>${[['main','Заёмщик'],['co','Созаёмщик'],['none','Не участвует']].map(([k,l])=>html`<button role="radio" aria-checked=${roles[p.id]===k} class=${roles[p.id]===k?'on':''} onClick=${()=>setRole(p.id,k)}>${l}</button>`)}</div></div>`)}
      ${err&&html`<${FieldError} text=${err}/>`}
      <p class="hint" style=${{margin:0}}>Доход созаёмщиков по умолчанию не учитываем — это можно изменить в анкете</p></div>
    <div class="modal-act"><button class="btn outline" onClick=${onClose}>Отмена</button><button class="btn primary" disabled=${!!err} onClick=${()=>{startMortgage(people.filter(p=>roles[p.id]!=='none').sort((x,y)=>(roles[y.id]==='main')-(roles[x.id]==='main')));onClose()}}>Перейти к подбору</button></div><//>`;
}
function FamilyRedirect(){useEffect(()=>{go('income')},[]);return null}
function Root(){
  const route=useRoute();
  const [f,setF]=useState(DEFAULT_FILTERS);
  const [selected,setSelected]=useState(new Set());
  const [client,setClient]=useState({name:'',phone:'',email:''});
  /* сделка на легаси-платформе, из которой запущена ипотека */
  const today=new Date().toLocaleDateString('ru-RU');
  const [ldeal,setLdeal]=useState({id:'new',parts:[],created:today,mortgage:false});
  const [a,setA]=useState(DEFAULT_ANKETA);
  const [files,setFiles]=useState({passport:[],snils:[]});
  const [co,setCo]=useState([]);
  /* анкеты созаёмщиков: id → {a, files, done}; who — чья анкета сейчас открыта */
  const [coA,setCoA]=useState({}); const [who,setWho]=useState('main');
  const SIGN0={method:'phone',status:'none',paperFiles:[],agree:false,drawn:false};
  const [sign,setSign]=useState(SIGN0); const [signs,setSigns]=useState({});
  const [done,setDone]=useState({});
  const [sent,setSent]=useState([]);
  /* снимок анкеты на момент отправки в каждый банк — для просмотра «что отправляли» без правки */
  const [sentSnap,setSentSnap]=useState({}); const [statusBank,setStatusBank]=useState(null); const [review,setReview]=useState({bank:null,step:'podbor'});
  const [toast,setToast]=useState('');
  const [prescore,setPrescore]=useState(null); const [psOpen,setPsOpen]=useState(false);
  /* чат с экспертом: история сохраняется между открытиями; ответ приходит и при закрытой модалке — тогда счётчик на виджете */
  const [chat,setChat]=useState({msgs:[],typing:false,unread:0}); const [chatOpen,setChatOpenS]=useState(false);
  const chatOpenRef=useRef(false);
  const setChatOpen=v=>{chatOpenRef.current=v;setChatOpenS(v);if(v)setChat(c=>({...c,unread:0}))};
  const sendChat=({text,file,ctx})=>{const at=new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
    setChat(c=>({...c,msgs:[...c.msgs,{from:'out',text,file,ctx,at}]}));
    setTimeout(()=>setChat(c=>({...c,typing:true})),700);
    setTimeout(()=>{const open=chatOpenRef.current;setChat(c=>({typing:false,unread:open?0:c.unread+1,msgs:[...c.msgs,{from:'in',text:file&&!text?'Файл получила, посмотрю и отвечу здесь.':chatReply(text||''),at:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}]}));if(!open)setToast('Эксперт ответил в чате')},2600)};
  const [termBy,setTermBy]=useState({});
  /* первый взнос, изменённый для отдельного банка */
  const [downBy,setDownBy]=useState({});
  /* выбранные почты получателей анкеты по банкам; по умолчанию — ипотечный отдел */
  const [recips,setRecips]=useState({});
  const [dealId,setDealId]=useState(()=>Math.max(...APPS0.map(d=>d.id))+1); const started=useRef(false);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2800);return()=>clearTimeout(t)},[toast]);
  const prog=PROGRAMS.find(p=>p.n===f.program);
  const loan=Math.max(0,f.price-f.down-(f.certOn?f.certAmount:0));
  const cut=f.subsidyOn&&f.domrf?f.domrf.cut:0;
  const offers=useMemo(()=>BANKS.map(([name,ini,d],i)=>{const sc=f.salaryBank===name?SALARY_CUT[name]||0:0;const rate=Math.max(0.1,prog.r+d-cut-sc);const pay=annuity(loan,rate,f.term);return {name,ini,delta:d,rate,pay,income:pay/0.6,salaryCut:sc,commission:(i*7)%11}}),[f.program,loan,f.term,cut,f.salaryBank]);
  const fromCard=p=>{const keys=Object.keys(p.card).filter(k=>has(p.card,k));const mar=p.card.maritalL;return {...DEFAULT_ANKETA,...p.card,...(mar?{marital:mar==='Состоит в браке'?'Женат / замужем':'Холост / не замужем'}:{}),gender:p.card.gender||p.sex,fromCard:true,cardId:p.id,cardKeys:mar?[...keys,'marital']:keys,cardDone:cardSteps(p)}};
  /* после отправки: если отмечен ещё не отправленный банк — продолжаем новую заявку, иначе статус */
  const draftBanks=()=>[...selected].filter(n=>!sent.some(x=>x.name===n));
  const flowStep=()=>sent.length&&!draftBanks().length?'status':(STEPS.map(x=>x[0]).find(k=>!done[k])||'signing');
  const legacy={ldeal,setLdeal,
    newDeal:()=>{setLdeal({id:'new',parts:[],created:today,mortgage:false});go('deal')},
    openDeal:id=>{if(id!==ldeal.id){const d=LEGACY_DEALS.find(x=>x.id===id);setLdeal({id,parts:d.parts,created:d.created.replace(/\.(\d\d)$/,'.20$1'),mortgage:false})}go('deal')},
    mortgageRoute:flowStep, mortgageStage:()=>sent.length?'отправлена в банки':(STEPS.find(x=>x[0]===flowStep())||[,''])[1],
    /* запуск ипотеки: участники из карточки становятся заёмщиком и созаёмщиками, их данные — в анкеты, подбор и прескоринг */
    startMortgage:ppl=>{const [m,...cs]=ppl;
      /* новая заявка — сбрасываем всё, что осталось от прошлой: фильтры, банки, подписи, получателей, сроки/взносы по банкам, чат, статусы */
      if(started.current)setDealId(x=>x+1); started.current=true;
      setF({...DEFAULT_FILTERS});setSign(SIGN0);setSigns({});setTermBy({});setDownBy({});setRecips({});setPsOpen(false);
      setChat({msgs:[],typing:false,unread:0});setChatOpenS(false);chatOpenRef.current=false;
      setA(fromCard(m));setFiles({passport:[...m.docs.passport],snils:[...m.docs.snils]});setCo(cs.map((p,i)=>({id:p.id,name:p.fio,spouse:i===0&&m.card.maritalL==='Состоит в браке'})));
      setCoA(Object.fromEntries(cs.map(p=>[p.id,{a:fromCard(p),files:{passport:[...p.docs.passport],snils:[...p.docs.snils]},done:{personal:cardSteps(p).personal}}])));
      setPrescore(cardPrescore(ppl));
      {const c=cardSteps(m);setDone({personal:c.personal,family:c.family});}setSent([]);setSentSnap({});setStatusBank(null);setReview({bank:null,step:'podbor'});setSelected(new Set());setWho('main');
      setClient({name:m.fio,phone:m.card.phone||'',email:m.card.email||''});setF(o=>({...o,birth:m.birthDate,sex:m.card.gender||m.sex}));
      setLdeal(o=>({...o,mortgage:true}));go('podbor');
      setToast(cs.length?'Ипотека добавлена в сделку — заёмщик и '+cs.length+' '+plural(cs.length,'созаёмщик','созаёмщика','созаёмщиков')+' подтянуты из карточки':'Ипотека добавлена в сделку — данные заёмщика подтянуты из карточки')}};
  /* новая заявка из прескоринга в листинге: первый в ppl — заёмщик, остальные — созаёмщики.
     ФИО, паспорт и скан — в анкеты, результат прескоринга — в заявку (повторно бюро не запрашиваем) */
  legacy.startFromPrescore=(r,ppl)=>{
    if(started.current)setDealId(x=>x+1); started.current=true;
    setF({...DEFAULT_FILTERS});setSign(SIGN0);setSigns({});setTermBy({});setDownBy({});setRecips({});setPsOpen(false);
    setChat({msgs:[],typing:false,unread:0});setChatOpenS(false);chatOpenRef.current=false;
    const ids=ppl.map((p,i)=>i===0?'main':(p.pid==='main'?'ps-'+Date.now():p.pid));
    const anketa=(p,src)=>{const f=p.form,fio=p.name,passNum=digits(f.series)+' '+digits(f.number),docs=(f.docs||[]).map(d=>({...d,from:'prescore'}));
      return {a:docs.length?{...DEFAULT_ANKETA,...src,fio,passNum,recognized:true,fromPrescore:true}:{...DEFAULT_ANKETA,fio,passNum,fromPrescore:true},docs}};
    const [m,...cs]=ppl; const ma=anketa(m,PASSPORT_DATA);
    setA(ma.a);setFiles({passport:ma.docs,snils:[]});
    setCo(cs.map((p,i)=>({id:ids[i+1],name:p.name})));
    setCoA(Object.fromEntries(cs.map((p,i)=>{const x=anketa(p,CO_PASSPORT);return [ids[i+1],{a:x.a,files:{passport:x.docs,snils:[]},done:{}}]})));
    setPrescore({...r,score:m.score,people:ppl.map((p,i)=>({...p,pid:ids[i],role:i?'Созаёмщик'+(ppl.length>2?' '+i:''):'Заёмщик'}))});
    setDone({});setSent([]);setSentSnap({});setStatusBank(null);setReview({bank:null,step:'podbor'});setSelected(new Set());setWho('main');
    setClient({name:m.name,phone:'',email:''});
    setLdeal({id:'ps-'+Date.now(),parts:[],created:today,mortgage:true});go('podbor');
    setToast(cs.length?'Заявка создана — заёмщик и '+cs.length+' '+plural(cs.length,'созаёмщик','созаёмщика','созаёмщиков')+' подтянуты из прескоринга':'Заявка создана — данные заёмщика подтянуты из прескоринга')};
  const signOf=id=>id==='main'?sign:(signs[id]||SIGN0);
  const setSignOf=(id,fn)=>id==='main'?setSign(fn):setSigns(m=>({...m,[id]:typeof fn==='function'?fn(m[id]||SIGN0):fn}));
  const value={signOf,setSignOf,...legacy,chat,sendChat,chatOpen,setChatOpen,psOpen,setPsOpen,termBy,setTermBy,downBy,setDownBy,recipsOf:n=>recips[n]||[mailsOf(n)[0].value],setRecipsOf:(n,v)=>setRecips(o=>({...o,[n]:v})),prescore,setPrescore,dealId,co,setCo,f,setF,selected,setSelected,client,setClient,a,setA,files,setFiles,sign,setSign,done,sent,setSent,toast,
    say:setToast,markDone:k=>setDone(o=>({...o,[k]:true})),calc:(()=>{const downOf=n=>downBy[n]!=null?downBy[n]:f.down;const loanOf=n=>Math.max(0,f.price-downOf(n)-(f.certOn?f.certAmount:0));const termOf=n=>termBy[n]||f.term;
      return {loan,cut,offers,termOf,downOf,loanOf,payOf:(o,minus=0)=>annuity(loanOf(o.name),o.rate-minus,termOf(o.name)),custom:n=>(termBy[n]!=null&&termBy[n]!==f.term)||(downBy[n]!=null&&downBy[n]!==f.down)}})(),
    sendToBanks:names=>{const at=nowAt();const fresh=names.filter(n=>!sent.some(x=>x.name===n));
      setSent(o=>[...o,...fresh.map(n=>({name:n,status:'sent',at}))]);
      const snap={at,f:{...f},calc:{},people:parts.map(p=>{const q=partOf(p.id);return {id:p.id,role:q.role,name:q.name,a:{...q.a},sign:{...signOf(p.id)}}}),files:{passport:[...files.passport],snils:[...files.snils]},banks:[...names]};
      fresh.forEach(n=>{const o=offersAll().find(x=>x.name===n);snap.calc[n]=o?{rate:o.rate,pay:value.calc.payOf(o),loan:value.calc.loanOf(n),term:value.calc.termOf(n),down:value.calc.downOf(n)}:null});
      setSentSnap(m=>{const x={...m};fresh.forEach(n=>x[n]=snap);return x});
      /* новую заявку в другой банк всегда подписываем заново */
      setSign(SIGN0);setSigns({});setDone(o=>({...o,signing:false}))},
    sentSnap,statusBank,setStatusBank,review,setReview,draftBanks};
  const offersAll=()=>value.calc.offers;
  /* короткий путь Сбербанка — по банкам новой заявки: после отправки в Сбер другой банк идёт полным путём */
  const drafts=draftBanks(); const sber=isSberOnly(sent.length&&drafts.length?new Set(drafts):selected); STEPS=sber?SBER_STEPS:FULL_STEPS; value.sber=sber;
  /* Сбер → другой банк: данные короткой анкеты уже в анкете заёмщика, недостающее дозаполняем в «Заёмщик и созаёмщики» */
  const sberUp=useRef(false);
  useEffect(()=>{if(sent.some(x=>x.name==='Сбербанк')&&!sber&&drafts.length&&!sberUp.current){sberUp.current=true;
    /* стаж из короткой анкеты: месяцев на текущем месте → «Стаж за последние 5 лет» */
    setA(o=>{const m=+o.monthsHere;if(!o.monthsHere&&o.monthsHere!==0||o.exp5!=='Выберите из списка')return o;return {...o,exp5:m<6?EXP5[0]:m<12?EXP5[1]:m<36?EXP5[2]:m<60?EXP5[3]:EXP5[4]}});
    setDone(o=>({...o,income:false}));setToast('Данные из анкеты в Сбербанк перенесены — дополните недостающее')}
    if(!sent.length)sberUp.current=false},[sber,sent.length,drafts.length]);
  /* ---------- участники: заёмщик и созаёмщики (супруг(а) из «Семейного положения» + добавленные) ---------- */
  const blankP=()=>({a:{...DEFAULT_ANKETA},files:{passport:[],snils:[]},done:{}});
  const ent=id=>coA[id]||blankP();
  const updP=(id,key,fn)=>setCoA(m=>{const e=m[id]||blankP();return {...m,[id]:{...e,[key]:typeof fn==='function'?fn(e[key]):fn}}});
  const parts=sber?[{id:'main'}]:[{id:'main'},...(a.spouseCo?[{id:'spouse',spouse:true}]:[]),...co];
  const isMain=who==='main'||!parts.some(p=>p.id===who);
  const partOf=id=>{const i=parts.findIndex(p=>p.id===id);const p=parts[i]||{id};const pa=id==='main'?a:ent(id).a;const pd=id==='main'?done:ent(id).done;
    const filled=id==='main'?!!(done.personal&&done.income):!!(pd.personal&&pd.income);
    return {id,i,a:pa,files:id==='main'?files:ent(id).files,done:pd,filled,name:pa.fio||p.name||'',role:id==='main'?'Заёмщик':p.spouse?'Созаёмщик · супруг(а)':'Созаёмщик'}};
  const doneOf=(pid,k)=>pid==='main'?!!done[k]:!!ent(pid).done[k];
  const flatSteps=()=>parts.flatMap(p=>['personal','income'].filter(k=>STEPS.some(s=>s[0]===k)).map(k=>({pid:p.id,k})));
  const toTop=()=>window.scrollTo({top:0,behavior:'smooth'});
  Object.assign(value,{
    doneOf,flatSteps,mainA:a,setMainA:setA,mainFiles:files,who:isMain?'main':who,parts,partOf,coA,setCoA,
    a:isMain?a:ent(who).a, setA:isMain?setA:fn=>updP(who,'a',fn),
    files:isMain?files:ent(who).files, setFiles:isMain?setFiles:fn=>updP(who,'files',fn),
    markDone:isMain?value.markDone:k=>updP(who,'done',o=>({...o,[k]:true})),
    /* переключение участника: созаёмщик заполняет только персональные данные и доход */
    switchTo:(id,step)=>{setWho(id);if(id!=='main'&&!['personal','income'].includes(step))go('personal');toTop()},
    addPart:(p,q)=>{if(parts.length>=4){setToast('В заявке — до 4 участников');return null}
      if(p){setCo(o=>[...o,{id:p.id,name:p.fio}]);setCoA(m=>({...m,[p.id]:{a:fromCard(p),files:{passport:[...p.docs.passport],snils:[...p.docs.snils]},done:{personal:cardSteps(p).personal}}}));
        setPrescore(r=>{const one=cardPrescore([personOf('p1'),p]).people[1];return r?{...r,people:[...r.people,{...one,role:'Созаёмщик'}]}:r});
        setToast(p.fio+' добавлен(а) созаёмщиком'+(cardSteps(p).personal?' — персональные данные из карточки':''));return p.id}
      const id='n'+Date.now(), name=(q||'').trim();setCo(o=>[...o,{id,name}]);setCoA(m=>({...m,[id]:{a:{...DEFAULT_ANKETA,fio:name},files:{passport:[],snils:[]},done:{}}}));
      setToast('Новый созаёмщик добавлен — его анкету можно заполнить после остальных');return id},
    removePart:id=>{if(id==='spouse')setA(o=>({...o,spouseCo:false}));setCo(o=>o.filter(c=>c.id!==id));setCoA(m=>{const n={...m};delete n[id];return n});if(who===id)setWho('main')},
    /* порядок анкет: заёмщик (персональные → семья и доход), затем каждый созаёмщик. После шага — следующий незаполненный
       ДАЛЬШЕ по списку; к более ранним возвращаемся, только если впереди всё заполнено */
    flowNext:step=>{const cur=isMain?'main':who; const list=flatSteps(); const at=list.findIndex(x=>x.pid===cur&&x.k===step);
      const open=x=>!(x.pid===cur&&x.k===step)&&!doneOf(x.pid,x.k);
      const nx=list.slice(at+1).find(open)||list.find(open);
      if(!nx){setWho('main');setToast(parts.length>1?'Анкеты всех участников заполнены':'');return go(STEPS.some(s=>s[0]==='signing')?'signing':nextOf(step))}
      if(nx.pid!==cur){setWho(nx.pid);const q=partOf(nx.pid);setToast('Дальше — '+(nx.pid==='main'?'анкета заёмщика':'анкета созаёмщика')+(q.name?': '+q.name:''))}
      go(nx.k);toTop()},
    flowBack:step=>{const cur=isMain?'main':who, i=parts.findIndex(p=>p.id===cur);
      if(isMain){const k=STEPS.findIndex(s=>s[0]===step);return go(k<=1?'podbor':STEPS[k-1][0])}
      if(step==='income')return go('personal');
      const prev=parts[i-1];setWho(prev.id);go('income');toTop()}});
  const order=STEPS.map(s=>s[0]);
  const DEMO={...PASSPORT_DATA,recognized:true,phone:'+7 (900) 123-45-67',snils:'123-456-789 01',email:'ivanov@example.com',income:'180000',org:'ООО «Северсталь-Инфо»',orgInn:'7701234567',position:'Ведущий инженер',workPhone:'+7 (495) 123-45-67',startDate:'01.03.2021',edus:[{level:'Высшее',year:'2008',place:'ТвГУ',spec:'Прикладная информатика'}],eduLevel:'Высшее',expYears:'14',jobs3:'1',exp5:'5 лет и более'};
  const devJump=h=>{const i=order.indexOf(h);const need=h==='status'?order.length:i;
    if(i>=0||h==='status')setLdeal(o=>o.mortgage?o:{...o,parts:o.parts.length?o.parts:['p1'],mortgage:true});
    if((i>=0||h==='status')&&!prescore)setPrescore(cardPrescore([personOf('p1')]));
    if(i>0||h==='status'){setA(o=>({...o,...DEMO}));setFiles(o=>o.passport.length?o:{...o,passport:[{name:'Паспорт.pdf',size:'1,8 МБ'}]});setDone(o=>{const n={...o};order.slice(0,need).forEach(k=>n[k]=true);return n})}
    if(h&&h!=='client'&&h!=='podbor'&&!selected.size)setSelected(new Set(['Абсолют Банк','Уралсиб']));
    if(h==='status'){setSign(o=>({...o,status:'signed'}));setSent(s=>s.length?s:[{name:'Абсолют Банк',status:'sent'},{name:'Уралсиб',status:'sent'}])}
    go(h)};
  /* guard: шаги идут строго по порядку */
  let target=route;
  if(order.includes(route)){ if(!selected.size&&route!=='podbor') target='podbor'; else { const gd=isMain?done:{...done,personal:!!ent(who).done.personal,family:true,income:!!ent(who).done.income}; const first=order.find(k=>!gd[k]&&!(k==='signing'&&!isMain)); const fi=first?order.indexOf(first):order.length; if(order.indexOf(route)>fi) target=first; } }
  if(route==='status'&&!sent.length) target=done[STEPS[STEPS.length-2][0]]?'signing':'podbor';
  useEffect(()=>{if(target!==route){go(target);setToast(target==='podbor'?'Сначала выберите банки на шаге «Подбор условий»':'Шаги анкеты заполняются по порядку')}},[target,route]);
  value.devJump=devJump;
  useEffect(()=>{if(!['personal','income'].includes(target)&&who!=='main')setWho('main')},[target]);
  const Page={'':AppList,deals:LegacyList,deal:LegacyDeal,podbor:Podbor,personal:Personal,family:FamilyRedirect,income:Income,signing:Signing,status:Status,review:Review,client:Client}[target];
  return html`<${Ctx.Provider} value=${value}><${Page} key=${target}/>${chatOpen&&html`<${ChatModal}/>`}<${Toast}/><//>`;
}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${Root}/>`);
