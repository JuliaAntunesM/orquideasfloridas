import { expect, test, type Page } from '@playwright/test';

/**
 * Testes de navegação ponta a ponta do funil.
 * Seletores usam textos visíveis (a experiência real da usuária).
 */

async function clickOption(page: Page, name: string | RegExp) {
  // alternativas podem ser botões (visual), radios (texto) ou checkboxes (multi)
  await page
    .getByRole('button', { name })
    .or(page.getByRole('radio', { name }))
    .or(page.getByRole('checkbox', { name }))
    .first()
    .click();
}

/** Dispensa o banner de consentimento (ele cobre o rodapé no mobile). */
async function dismissConsent(page: Page) {
  const deny = page.getByRole('button', { name: 'Apenas essenciais' });
  if (await deny.isVisible().catch(() => false)) await deny.click();
}

test.describe('Quiz Orquídeas Floridas', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/quiz');
    await dismissConsent(page);
  });

  test('jornada floridas → manutenção chega ao resultado personalizado', async ({ page }) => {
    await page.goto('/quiz');
    await expect(page.getByText(/Descubra o caminho para ter orquídeas/)).toBeVisible();

    await clickOption(page, 'Lindas e floridas');
    await clickOption(page, 'Fazer minhas flores durarem mais');
    await clickOption(page, 'Saber quando regar');
    // tela intermediária A
    await expect(page.getByText(/Vamos cuidar da beleza/)).toBeVisible();
    await clickOption(page, 'CONTINUAR MEU PLANO');

    await clickOption(page, 'Entre 1 e 3 anos');
    await clickOption(page, 'Entre 2 e 5');
    await clickOption(page, 'Dentro de casa');
    await clickOption(page, /bastante luz natural indireta/);
    await clickOption(page, /rotina de rega e observação/);
    // perfil intermediário
    await expect(page.getByText(/Já conhecemos melhor seu momento/)).toBeVisible();
    await clickOption(page, 'DEFINIR MEUS OBJETIVOS');

    await clickOption(page, /flores bonitas por mais tempo/);
    await clickOption(page, 'Sentir orgulho dos meus cuidados');
    // timeline
    await expect(page.getByText(/daqui a 30 dias/)).toBeVisible();
    await clickOption(page, 'QUERO ALCANÇAR MEU OBJETIVO');

    await clickOption(page, /aprofundar meus conhecimentos/);
    await clickOption(page, 'CONTINUAR');
    await clickOption(page, 'Técnicas de floração');
    // método RNF
    await expect(page.getByText('Método RNF')).toBeVisible();
    await clickOption(page, 'QUERO CONHECER MEU PLANO');

    await clickOption(page, 'Hoje mesmo!');
    // transição → resultado
    await expect(page.getByText(/Seu plano está pronto|cuidar ainda melhor/i).first()).toBeVisible({ timeout: 10_000 });
    await expect(page).toHaveURL(/\/resultado/);
    await expect(page.getByText(/cuidar ainda melhor delas/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /QUERO CUIDAR AINDA MELHOR/ })).toBeVisible();
  });

  test('jornada iniciante chega ao resultado de primeiros passos', async ({ page }) => {
    await page.goto('/quiz');
    await clickOption(page, 'Ainda não cultivo, mas quero começar');
    await clickOption(page, 'Quero cultivar minha primeira orquídea');
    await clickOption(page, 'Não saber quando regar');
    await clickOption(page, 'CONTINUAR MEU PLANO');
    await clickOption(page, 'Nunca cultivei plantas');
    await clickOption(page, 'Apenas uma, para aprender');
    await clickOption(page, 'Dentro de casa');
    await clickOption(page, /bastante luz natural indireta/);
    await clickOption(page, /rotina completa desde o início/);
    await clickOption(page, 'DEFINIR MEUS OBJETIVOS');
    await clickOption(page, /primeira orquídea saudável/);
    await clickOption(page, /primeira orquídea crescer/);
    await clickOption(page, 'QUERO ALCANÇAR MEU OBJETIVO');
    await clickOption(page, 'Não tenho muita experiência');
    await clickOption(page, 'CONTINUAR');
    await clickOption(page, /guia ilustrado/);
    await clickOption(page, 'QUERO CONHECER MEU PLANO');
    await clickOption(page, /apenas pesquisando/);

    await expect(page).toHaveURL(/\/resultado/, { timeout: 10_000 });
    await expect(page.getByText(/primeiras orquídeas com confiança/i)).toBeVisible();
  });

  test('voltar altera respostas e recalcula a jornada', async ({ page }) => {
    await page.goto('/quiz');
    await clickOption(page, 'Saudáveis, mas sem flores');
    await expect(page.getByText(/Há quanto tempo/)).toBeVisible();
    await page.getByRole('button', { name: 'Voltar para a pergunta anterior' }).click();
    await clickOption(page, 'Enfraquecidas ou com problemas');
    await expect(page.getByText(/Qual problema você mais percebe/)).toBeVisible();
  });

  test('sessão é restaurada após recarregar a página', async ({ page }) => {
    await page.goto('/quiz');
    await clickOption(page, 'Lindas e floridas');
    await expect(page.getByText(/O que você gostaria de melhorar/)).toBeVisible();
    await page.reload();
    await expect(page.getByText(/O que você gostaria de melhorar/)).toBeVisible();
  });

  test('/resultado sem sessão mostra fallback para iniciar o quiz', async ({ page }) => {
    await page.goto('/resultado');
    await expect(page.getByText(/ainda não foi criado/)).toBeVisible();
    await expect(page.getByRole('link', { name: /FAZER O QUIZ/ })).toBeVisible();
  });

  test('múltipla escolha com alternativa exclusiva', async ({ page }) => {
    await page.goto('/quiz');
    await clickOption(page, 'Saudáveis, mas sem flores');
    await clickOption(page, 'Mais de 1 ano');
    // pergunta multi: marca duas, depois a exclusiva
    await clickOption(page, 'Adubos comprados em lojas');
    await clickOption(page, 'Receitas caseiras');
    await clickOption(page, 'Ainda não sei por onde começar');
    await clickOption(page, 'Continuar');
    await expect(page.getByText(/pode surpreender você/)).toBeVisible();
  });

  test('quiz funciona sem consentimento de cookies publicitários', async ({ page }) => {
    // consentimento já negado no beforeEach — o quiz continua normal
    await clickOption(page, 'Lindas e floridas');
    await expect(page.getByText(/O que você gostaria de melhorar/)).toBeVisible();
  });

  test('anúncio de adubação adapta a entrada sem forçar a jornada', async ({ page }) => {
    await page.goto('/quiz?origem=adubacao&utm_source=facebook');
    await expect(page.getByText(/cuidados de nutrição/)).toBeVisible();
    // a jornada segue a resposta real, não o anúncio
    await clickOption(page, 'Enfraquecidas ou com problemas');
    await expect(page.getByText(/Qual problema você mais percebe/)).toBeVisible();
  });

  test('oferta recebe o perfil e mostra página de vendas personalizada', async ({ page }) => {
    // semeia uma sessão completa via localStorage-less path: passa pelo fluxo real resumido
    await page.goto('/quiz');
    await clickOption(page, 'Ainda não cultivo, mas quero começar');
    await clickOption(page, 'Quero decorar minha casa com flores');
    await clickOption(page, 'Decorar minha varanda');
    await clickOption(page, 'CONTINUAR MEU PLANO');
    await clickOption(page, 'Tenho algumas plantas em casa');
    await clickOption(page, 'Duas ou três');
    await clickOption(page, 'Na varanda ou sacada');
    await clickOption(page, 'Recebe sol pela manhã');
    await clickOption(page, 'Escolher uma orquídea saudável');
    await clickOption(page, 'DEFINIR MEUS OBJETIVOS');
    await clickOption(page, /cantinho cheio de flores/);
    await clickOption(page, /casa mais bonita/);
    await clickOption(page, 'QUERO ALCANÇAR MEU OBJETIVO');
    await clickOption(page, 'Não tenho muito tempo para aprender');
    await clickOption(page, 'CONTINUAR');
    await clickOption(page, 'Alguns minutos por dia');
    await clickOption(page, 'QUERO CONHECER MEU PLANO');
    await clickOption(page, 'Nos próximos dias');
    await expect(page).toHaveURL(/\/resultado/, { timeout: 10_000 });
    await page.getByRole('link', { name: /QUERO COMEÇAR A CULTIVAR/ }).click();
    await expect(page).toHaveURL(/\/oferta\?perfil=iniciante/);
    await expect(page.getByText(/Comece a cultivar orquídeas com confiança/)).toBeVisible();
    await expect(page.getByText('R$ 37,90')).toBeVisible();
  });
});
