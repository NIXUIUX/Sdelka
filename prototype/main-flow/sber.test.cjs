/* Сценарий 04: короткая заявка в Сбербанк → «Отправить в другой банк» (Альфа) → данные Сбера перенесены, дозаполняем остальное.
   Запуск: node sber.test.cjs (нужен local.html, см. HANDOFF.md) */
const path=require('path');
const PAGE='file://'+path.join(__dirname,'local.html');
const SCAN=path.join(__dirname,'fixtures','scan.pdf');
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:1000}});const errs=[],log=[];p.on('pageerror',e=>errs.push(e.message));
 const pick=async(label,val)=>{await p.locator('button.field.select',{hasText:label}).first().click();await p.waitForTimeout(100);await p.locator('.menu [role=option]',{hasText:val}).first().click();await p.waitForTimeout(100)};
 const fillIf=async(id,v)=>{const l=p.locator('#'+id);if(await l.count()&&!(await l.inputValue()))await l.fill(v)};
 const next=async()=>{await p.locator('.bottom button',{hasText:/^Продолжить|Отправить/}).last().click();await p.waitForTimeout(700)};
 const hash=()=>p.evaluate(()=>location.hash);
 try{
 await p.goto(PAGE+'#deals');await p.waitForTimeout(400);await p.locator('.lg-table tbody tr').nth(2).click();await p.waitForTimeout(300);await p.locator('.lg-svc-tile').first().click();await p.waitForTimeout(600);
 await p.getByPlaceholder('Найти банк').fill('Сбер');await p.waitForTimeout(200);await p.locator('article.bank',{hasText:'Сбербанк'}).first().locator('.cb').click();await p.getByPlaceholder('Найти банк').fill('');await p.waitForTimeout(200);
 log.push('шаги Сбера: '+(await p.locator('.ph-steps li').allTextContents()).join(' / '));
 await next();log.push('после подбора → '+await hash());
 if(!(await p.locator('.anketa .file, .pacc-body .file').count()))await p.locator('#up-pass').setInputFiles(SCAN);await p.waitForTimeout(1800);
 await p.locator('#up-snils').setInputFiles(SCAN).catch(()=>{});
 await fillIf('p-addr','г. Москва, ул. Тверская, д. 1, кв. 1');await fillIf('p-phone','9001112233');await fillIf('p-mail','test@example.com');
 await fillIf('p-inc','180000');const mh=p.locator('#p-months');if(await mh.count()){await mh.fill('30').catch(()=>{})}
 await next();log.push('короткая анкета → '+await hash()+' '+(await p.locator('.err-text').allTextContents()).slice(0,3).join('; '));
 await next();log.push('отправка в Сбер → '+await hash());
 await p.getByRole('button',{name:/Отправить в другой банк/}).click();await p.waitForTimeout(400);
 await p.getByPlaceholder('Найти банк').fill('Альфа');await p.waitForTimeout(200);await p.locator('article.bank',{hasText:'Альфа-Банк'}).first().locator('.cb').click();await p.getByPlaceholder('Найти банк').fill('');await p.waitForTimeout(200);
 log.push('шаги новой заявки: '+(await p.locator('.ph-steps li').allTextContents()).join(' / '));
 await next();log.push('Альфа после подбора → '+await hash()+' | тост: '+(await p.locator('.toast').textContent().catch(()=>'')));
 const inc=await p.locator('#i-inc').inputValue().catch(()=>'нет поля');log.push('доход перенесён: '+inc+' | стаж: '+(await p.locator('button.field.select',{hasText:'Стаж за последние 5 лет'}).textContent().catch(()=>'—')).replace('Стаж за последние 5 лет',''));
 log.push('блоки: '+(await p.locator('.pacc-i').evaluateAll(l=>l.map(x=>x.querySelector('.pacc-t').textContent+(x.classList.contains('open')?' [открыт]':'')+(x.querySelector('.pacc-n.done')?' ✓':'')))).join(' | '));
 await pick('Семейное положение','Холост');await pick('Тип занятости','По найму');await pick('Вид трудового договора','Бессрочный');
 if(await p.locator('button.field.select',{hasText:'Тип подтверждения дохода'}).count())await pick('Тип подтверждения дохода','2-НДФЛ');
 for(const k of ['ndfl','work','second']){if(await p.locator('#up-'+k).count())await p.locator('#up-'+k).setInputFiles(SCAN)}
 await fillIf('w-org','ООО Ромашка');await fillIf('w-inn','7701234567');await fillIf('w-pos','Инженер');await fillIf('w-ph','4951234567');await fillIf('w-start','01.03.2020');
 await pick('Образование','Высшее');await fillIf('e-exp','10');await fillIf('e-jobs3','1');
 await p.waitForTimeout(300);await next();log.push('семья и доход → '+await hash()+' '+(await p.locator('.err-text').allTextContents()).slice(0,4).join('; '));
 if(await hash()==='#signing')log.push('подписание: '+(await p.locator('.participant .badge').allTextContents()).join(', ')+' | получатели: '+((await p.locator('.anketa').innerText()).match(/Получатели в банках[\s\S]{0,200}/)||[''])[0].replace(/\n/g,' '));
 }catch(e){log.push('💥 '+e.message.split('\n')[0])}
 console.log(log.join('\n')+(errs.length?'\nJS: '+errs.join('|'):''));await b.close()})();
