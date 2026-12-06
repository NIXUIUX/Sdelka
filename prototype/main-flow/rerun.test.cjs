/* Автотест прототипа флоу С (Playwright).
   Подготовка: npm i --no-save playwright react@18.3.1 react-dom@18.3.1 htm@3.1.1 && npx playwright install chromium
   Сборка офлайн-страницы: python3 build.py && python3 local.py
   Запуск: node rerun.test.cjs [01|02|03]   (без аргумента — все сценарии) */
const path=require('path');
const PAGE='file://'+path.join(__dirname,'local.html');
const SCAN=path.join(__dirname,'fixtures','scan.pdf');
// полный проход сценария 02, затем повторный запуск ипотеки — проверяем, что данные прошлой заявки не остались
const { execSync } = require('child_process');
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const pick=async(l,v)=>{await p.locator('button.field.select',{hasText:l}).first().click();await p.locator('.menu [role=option]',{hasText:v}).first().click()};
 await p.goto(PAGE+'#deals');await p.waitForTimeout(400);
 // проход 1: row0, всё заполнить через экраны (demo jump до статуса) + ручные правки
 await p.locator('.lg-table tbody tr').nth(0).click();await p.waitForTimeout(300);await p.locator('.lg-svc-tile').first().click();await p.waitForTimeout(400);if(await p.locator('.ps-roles').count()){await p.click('.modal >> text=Создать заявку');await p.waitForTimeout(400)}
 await pick('Программа','Семейная ипотека');await p.locator('.pf-more-h').click();await pick('Зарплатный банк','Уралсиб');
 await p.locator('article.bank .cb').nth(0).click();await p.locator('article.bank .cb').nth(1).click();
 await p.locator('button',{hasText:/^Продолжить/}).last().click();await p.waitForTimeout(400);
 await pick('Несовершеннолетние дети','2');await p.fill('#k-bd0','01.01.2022');await pick('Тип занятости','ИП');await p.fill('#i-inc','777000');
 await p.getByRole('button',{name:'Экраны прототипа'}).click();await p.locator('.pop.screens a',{hasText:'Подписание'}).click();await p.waitForTimeout(400);
 await p.locator('.participant').first().locator('.segtabs [role=tab]',{hasText:'На экране'}).click();
 const id1=await p.locator('.flow-head, .fh, header').first().innerText().catch(()=>'');
 // назад в легаси, другая сделка, затем снова первая
 await p.evaluate(()=>location.hash='deals');await p.waitForTimeout(300);
 for(const row of [2,0]){await p.locator('.lg-table tbody tr').nth(row).click();await p.waitForTimeout(300);await p.locator('.lg-svc-tile').first().click();await p.waitForTimeout(400);if(await p.locator('.ps-roles').count()){await p.click('.modal >> text=Создать заявку');await p.waitForTimeout(400)}
  const r=[];
  r.push('hash '+await p.evaluate(()=>location.hash));
  r.push('программа='+(await p.locator('button.field.select',{hasText:'Программа'}).first().innerText()).split('\n').pop());
  r.push('выбрано банков='+await p.locator('article.bank .cb.on, article.bank [aria-checked=true]').count());
  r.push('номер='+((await p.locator('main').innerText()).match(/(?:Заявка №|Номер заявки)\s*(\d+)/)||[])[1]);
  await p.locator('article.bank .cb').nth(0).click();await p.locator('button',{hasText:/^Продолжить/}).last().click();await p.waitForTimeout(400);
  if(await p.evaluate(()=>location.hash)==='#personal'){await p.evaluate(()=>location.hash='income');await p.waitForTimeout(300)}
  const sel=await p.locator('.anketa button.field.select').evaluateAll(es=>es.map(e=>e.innerText.replace(/\n/g,'=')));
  r.push('семья/доход: '+sel.slice(0,6).join(' | ')+' | доход='+await p.inputValue('#i-inc').catch(()=>'-')+' | детей карточек='+await p.locator('.kid-card').count());
  console.log('строка '+row+': '+r.join(' · '));
  await p.evaluate(()=>location.hash='deals');await p.waitForTimeout(300);}
 console.log(errs.join('|')||'ok');await b.close()})();
