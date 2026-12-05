import { chromium } from '@playwright/test';
const b = await chromium.launch();
for (const [w,h,label] of [[412,839,'Pixel7'],[375,667,'SE']]) {
  const p = await b.newPage({ viewport:{width:w,height:h}, isMobile:true, hasTouch:true });
  await p.goto('http://localhost:4173/quiz');
  await p.getByRole('button', { name: 'Apenas essenciais' }).click().catch(()=>{});
  const over = () => p.evaluate(() => document.documentElement.scrollHeight - document.documentElement.clientHeight);
  const log = async (name)=>console.log(label, name, 'overflow:', await over());
  await log('q1');
  await p.getByRole('button', { name: 'Lindas e floridas' }).click();
  await log('q2a');
  await p.getByRole('radio').first().click();
  await p.getByRole('radio').first().click(); await p.waitForTimeout(300); await log('inter_a');
  await p.getByRole('button', { name: 'CONTINUAR MEU PLANO' }).click();
  await p.getByRole('radio').first().click(); // q4
  await p.getByRole('radio').first().click(); // q5
  await p.getByRole('button', { name: 'Dentro de casa' }).click(); await log('q6a');
  await p.getByRole('radio').first().click(); // q7
  await p.getByRole('radio').first().click(); await p.waitForTimeout(300); await log('perfil');
  await p.getByRole('button', { name: 'DEFINIR MEUS OBJETIVOS' }).click(); await log('q9');
  await p.getByRole('button').filter({hasText:/flores bonitas por mais tempo|Saudáveis durante/}).first().click();
  await p.getByRole('radio').first().click(); await p.waitForTimeout(300); await log('timeline');
  await p.getByRole('button', { name: 'QUERO ALCANÇAR MEU OBJETIVO' }).click();
  await p.getByRole('radio').first().click(); await p.waitForTimeout(300); await log('objecao_msg');
  await p.getByRole('button', { name: 'CONTINUAR' }).click();
  await p.getByRole('radio').first().click(); await p.waitForTimeout(300); await log('rnf');
  await p.getByRole('button', { name: 'QUERO CONHECER MEU PLANO' }).click(); await log('q13');
  await p.close();
}
await b.close();
