/* Автотест прототипа флоу С (Playwright).
   Подготовка: npm i --no-save playwright react@18.3.1 react-dom@18.3.1 htm@3.1.1 && npx playwright install chromium
   Сборка офлайн-страницы: python3 build.py && python3 local.py
   Запуск: node scenarios.test.cjs [01|02|03]   (без аргумента — все сценарии) */
const path=require('path');
const PAGE='file://'+path.join(__dirname,'local.html');
const SCAN=path.join(__dirname,'fixtures','scan.pdf');
const { chromium } = require('playwright');
const SC=[
 {n:'01 Стандартная',row:2,program:'Стандартная ипотека',region:'г. Москва',kids:0,proofMain:'2-НДФЛ',spouseInc:null},
 {n:'02 Семейная',row:0,program:'Семейная ипотека',region:'г. Москва',kids:2,proofMain:'2-НДФЛ',spouseInc:false},
 {n:'03 Семейная',row:0,program:'Семейная ипотека',region:'Свердловская область',kids:3,proofMain:'По 2 документам',spouseInc:true},
];
(async () => { const b = await chromium.launch(); const out=[];
 for (const s of SC.filter(x=>!process.argv[2]||x.n.startsWith(process.argv[2]))) { const log=[]; const errs=[];
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } }); p.on('pageerror',e=>errs.push(e.message));
  const pick=async(label,val)=>{await p.locator('button.field.select',{hasText:label}).first().click();await p.waitForTimeout(100);await p.locator('.menu [role=option]',{hasText:val}).first().click();await p.waitForTimeout(100)};
  const fillIf=async(id,v)=>{const l=p.locator('#'+id);if(await l.count()&&!(await l.inputValue()))await l.fill(v)};
  const next=async()=>{await p.locator('.bottom button',{hasText:/^Продолжить|Отправить/}).last().click();await p.waitForTimeout(600)};
  const errsOn=async()=> (await p.locator('.err-text').allTextContents()).map(x=>x.slice(0,50));
  try{
  await p.goto(PAGE+'#deals'); await p.waitForTimeout(400);
  await p.locator('.lg-table tbody tr').nth(s.row).click(); await p.waitForTimeout(300);
  await p.locator('.lg-svc-tile').first().click(); await p.waitForTimeout(500);
  /* несколько участников — окно «Кто заёмщик?»: оставляем первого */
  if(await p.locator('.ps-roles').count()){await p.click('.modal >> text=Создать заявку');await p.waitForTimeout(400)}
  log.push('участники: '+(await p.locator('.pc-tabs small').allTextContents()).join(', ')||'один');
  await pick('Программа',s.program); await pick('Регион',s.region);
  if(s.kids){const k=p.locator('.pf-kids [role=radio]',{hasText:String(s.kids)});if(await k.count())await k.first().click();else log.push('нет выбора детей в подборе')}
  const alfa=p.locator('article.bank',{hasText:'Альфа-Банк'});
  if(!await alfa.count()){log.push('❌ Альфа-Банк не в списке подходящих');}
  else {await alfa.first().locator('.cb').click(); log.push('Альфа-Банк выбран');}
  await p.locator('button',{hasText:/^Продолжить/}).last().click(); await p.waitForTimeout(600);
  log.push('после подбора → '+await p.evaluate(()=>location.hash));
  // анкеты всех участников
  for(let guard=0;guard<8;guard++){
   const h=await p.evaluate(()=>location.hash); const who=await p.locator('.who-wrap .sc-who b').textContent().catch(()=>'?');
   if(h==='#personal'){
     if(!(await p.locator('.anketa .file').count()))await p.locator('#up-pass').setInputFiles(SCAN);
     await p.waitForTimeout(1800);
     if(!(await p.locator('#up-snils').evaluate(e=>e.closest('.stack').querySelectorAll('.file').length)))await p.locator('#up-snils').setInputFiles(SCAN);
     await fillIf('p-addr','г. Москва, ул. Тверская, д. 1, кв. 1'); await fillIf('p-phone','9001112233'); await fillIf('p-mail','test@example.com');
     await next(); const e=await errsOn(); log.push(who+': персональные → '+await p.evaluate(()=>location.hash)+(e.length?' ⚠ '+e.join('; '):''));
     if(e.length)break; continue;
   }
   if(h==='#income'){
     const isMain=(await p.locator('.who-wrap .sc-who small').textContent())==='Заёмщик';
     if(isMain){
       await pick('Семейное положение','Женат / замужем');
       if(s.kids){await pick('Несовершеннолетние дети',String(s.kids));
         for(let i=0;i<s.kids;i++){await p.fill('#k-bd'+i,['12.03.2021','01.06.2023','05.02.2015'][i]);if(!s.certsToSpouse)await p.locator('#k-doc'+i).setInputFiles(SCAN)}}
     } else {
       const sw=p.getByText('Учитывать доход созаёмщика');const on=await p.locator('.inc-sw input').isChecked().catch(()=>false);
       if(s.spouseInc&&!on)await sw.click(); if(s.spouseInc===false&&on)await sw.click(); await p.waitForTimeout(200);
       for(let i=0;i<3;i++){if(await p.locator('#s-doc'+i).count()){if(s.certsToSpouse){await p.locator('#s-doc'+i).setInputFiles(SCAN)}}}
       if(await p.locator('#s-doc0').count())log.push('  в анкете супруги блок «Дети», свидетельств у заёмщика: '+(s.certsToSpouse?'нет — грузим здесь':'уже есть'));
     }
     /* доход созаёмщика не учитываем — в блоке только «Образование» */
     if(!isMain&&!(await p.locator('button.field.select',{hasText:'Тип занятости'}).count())){await pick('Образование','Высшее');await next();const e=await errsOn();
       log.push(who+' (доход не учтён, только образование): → '+await p.evaluate(()=>location.hash)+(e.length?' ⚠ '+e.join('; '):''));if(e.length)break;continue}
     await pick('Тип занятости','По найму'); await pick('Вид трудового договора','Бессрочный');
     const hasProof=await p.locator('button.field.select',{hasText:'Тип подтверждения дохода'}).count();
     if(hasProof){await pick('Тип подтверждения дохода',isMain?s.proofMain:'По 2 документам'); await p.fill('#i-inc','150000');}
     await p.waitForTimeout(300); for(const k of ['ndfl','work','second']){if(await p.locator('#up-'+k).count()){await p.locator('#up-'+k).setInputFiles(SCAN);log.push('  загружен '+k)}}
     await fillIf('w-org','ООО Ромашка'); await fillIf('w-inn','7701234567'); await fillIf('w-pos','Инженер'); await fillIf('w-ph','4951234567'); await fillIf('w-start','01.03.2020');
     await pick('Образование','Высшее'); await p.fill('#e-exp','10'); await p.fill('#e-jobs3','1'); await pick('Стаж за последние 5 лет','5 лет и более');
     await next(); const e=await errsOn(); log.push(who+(isMain?'':' (доход '+(hasProof?'учтён':'не учтён')+')')+': семья и доход → '+await p.evaluate(()=>location.hash)+(e.length?' ⚠ '+e.join('; '):''));
     if(e.length)break; continue;
   }
   break;
  }
  log.push('steps: '+(await p.locator('.ph-steps li').allTextContents()).join(' / ')+' · подшаги: '+(await p.locator('.ph-sub .ph-sub-i').allTextContents()).join(' / '));
  if(s.n.startsWith('02')) await p.locator('.phd').screenshot({path:path.join(__dirname,'shots','stepsnav.png')});
  // подписание
  if(await p.evaluate(()=>location.hash)==='#signing'){
   log.push('подписантов на экране: '+await p.locator('.participant').count()+' ('+(await p.locator('.participant .p-head h3').allTextContents()).join(', ')+')');
   const n=await p.locator('.participant').count();
   for(let i=0;i<n;i++){const c=p.locator('.participant').nth(i);await c.locator('.segtabs [role=tab]',{hasText:'На экране'}).click();await p.waitForTimeout(150);
     await c.getByText('Ознакомлен с документами').click();await c.getByRole('button',{name:'Вставить подпись'}).click();await c.getByRole('button',{name:/Подписать документы/}).click();await p.waitForTimeout(200)}
   log.push('подписано: '+await p.locator('.participant .badge',{hasText:'Подписано'}).count()+' из '+n);
   await next(); await p.waitForTimeout(500);
   await p.waitForTimeout(300); for(let i=0;i<3;i++){const r=p.locator('.side button,.side-card button',{hasText:/Обновить/}).first();if(await r.count()){await r.click();await p.waitForTimeout(300)}}
   log.push('статус Альфа: '+(await p.locator('.p-head .badge').first().textContent())+' | плашка: '+(await p.locator('.appr-note b').textContent().catch(()=>'нет'))+' | выделено: '+(await p.locator('.appr-grid .diff span').allTextContents()).join(', '));
   if(s.n.startsWith('01')) await p.locator('.appr').screenshot({path:path.join(__dirname,'shots','appr-less.png')});
   await p.getByRole('button',{name:/Отправить в другой банк/}).click(); await p.waitForTimeout(400);
   const other=p.locator('article.bank:not(.sent)').filter({hasNot:p.locator('.cb.on')}).first(); await other.locator('.cb').click().catch(()=>{});
   await p.locator('button',{hasText:/^Продолжить/}).last().click(); await p.waitForTimeout(500);
   log.push('другой банк → '+await p.evaluate(()=>location.hash)+' | получатели: '+(await p.locator('.anketa').innerText()).match(/Получатели в банках[\s\S]{0,160}/)?.[0].replace(/\n/g,' '));
   /* новую заявку в другой банк подписываем заново */
   log.push('перед повторной отправкой: '+(await p.locator('.participant .badge').allTextContents()).join(', '));
   {const n=await p.locator('.participant').count();for(let i=0;i<n;i++){const c=p.locator('.participant').nth(i);await c.locator('.segtabs [role=tab]',{hasText:'На экране'}).click();await p.waitForTimeout(150);
     await c.getByText('Ознакомлен с документами').click();await c.getByRole('button',{name:'Вставить подпись'}).click();await c.getByRole('button',{name:/Подписать документы/}).click();await p.waitForTimeout(200)}}
   await p.locator('.bottom button',{hasText:/Отправить/}).last().click(); await p.waitForTimeout(500); log.push('после повторной отправки → '+await p.evaluate(()=>location.hash)+' банков в списке: '+await p.locator('.bank-pick').count());
   log.push('после отправки → '+await p.evaluate(()=>location.hash)+' | '+(await p.locator('main').innerText()).match(/Альфа-Банк[^\n]*\n?[^\n]*/)?.[0]?.replace(/\n/g,' ')||'');
  }
  }catch(e){log.push('💥 '+e.message.split('\n')[0])}
  out.push('== '+s.n+'\n'+log.join('\n')+(errs.length?'\nJS: '+errs.join('|'):''));
  await p.close();
 }
 console.log(out.join('\n')); await b.close(); })();
