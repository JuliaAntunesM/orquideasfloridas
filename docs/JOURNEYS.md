# Mapa das Jornadas — Quiz Orquídeas Floridas

Cada jornada responde **13 perguntas**, intercaladas com telas intermediárias
(não contadas na barra de progresso).

```
q1 (condição inicial, visual)
 ├─ A floridas ──────────→ JORNADA A
 ├─ B sem flores ────────→ JORNADA B
 ├─ C enfraquecidas ─────→ JORNADA C
 ├─ D coleção mista ─────→ JORNADA D
 └─ E ainda não cultivo ─→ JORNADA E
```

## JORNADA A — orquídeas floridas

| # | Nó | Pergunta | Destino |
|---|-----|----------|---------|
| 2 | q2a | O que melhorar? | duracao→q3a_duracao · novas_floracoes→q3a_floracoes · mudas→q3a_mudas · colecao→q3a_colecao |
| 3 | q3a_* | Detalhe da escolha | → inter_a |
| — | inter_a | "Vamos cuidar da beleza que você já conquistou!" (variante coleção: mudinhas) | → q4 |

Prioridades: duração→manutenção · florações→floração · mudas/coleção→coleção.

## JORNADA B — orquídeas sem flores

| # | Nó | Pergunta | Destino |
|---|-----|----------|---------|
| 2 | q2b | Há quanto tempo sem flores? | recente→q3b_recente · 3m+→q3b_tentativas (multi) · não sei→q3b_avaliacao |
| 3 | q3b_* | Pós-floração / tentativas / avaliação | → inter_b |
| — | inter_b | "Uma orquídea sem flores ainda pode surpreender você!" | → q4 |

Prioridade: floração (todas as rotas).

## JORNADA C — orquídeas enfraquecidas

| # | Nó | Pergunta | Destino |
|---|-----|----------|---------|
| 2 | q2c | Qual problema? (visual) | folhas→q3c_folhas · raizes→q3c_raizes · pragas→q3c_pragas · não sei→q3c_desconhecido |
| 3 | q3c_* | Rega / raízes / sinais / dificuldade | → inter_c |
| — | inter_c | "Entender sua planta é o primeiro passo…" | → q4 |

Prioridade: recuperação. `q3c_folhas` marca `q3Topic=rega` → q8 usa variante substrato.

## JORNADA D — coleção com condições mistas

| # | Nó | Pergunta | Destino |
|---|-----|----------|---------|
| 2 | q2d | Prioridade para a coleção | recuperar→q3d_recuperar · reflorecer→q3d_floracao · manter→q3d_manter · variedades→q3d_variedades · multiplicar→q3d_multiplicar |
| 3 | q3d_* | Detalhe da prioridade | → inter_d |
| — | inter_d | Copy adaptada à prioridade | → q4 |

Prioridades: recuperação / floração / manutenção / coleção / coleção.

## JORNADA E — iniciantes

| # | Nó | Pergunta | Destino |
|---|-----|----------|---------|
| 2 | q2e | O que desperta interesse? | primeira→q3e_primeira · decorar→q3e_decorar · hobby→q3e_hobby · colecao→q3e_colecao |
| 3 | q3e_* | Preocupação / decoração / hobby / coleção | → inter_e |
| — | inter_e | "Você está prestes a descobrir um hobby maravilhoso!" | → q4i |

Prioridade: iniciação ao cultivo.

## Tronco comum (perguntas 4–13)

```
#4  q4 (cultivadoras) | q4i (iniciantes)     experiência
#5  q5  | q5i                                quantidade
#6  q6  | q6i (visual)                       ambiente → casa/varanda/quintal/orquidário/vários
#7  q7_casa | q7_varanda | q7_quintal | q7_orquidario | q7i_orquidario | q7_varios
       └─→ resolver por prioridade:
           floracao+q3Topic=adubacao → q8f_sinais
           floracao                  → q8f_adubo
           manutencao                → q8m
           recuperacao+q3Topic=rega  → q8r_substrato
           recuperacao               → q8r
           colecao                   → q8c
           iniciante                 → q8i
#8  q8*                                  rotina específica
    → perfil (revelação intermediária)   → resolver por prioridade → q9*
#9  q9f|q9m|q9r|q9c|q9i (visual)         objetivo futuro → goalCategory → q10*
#10 q10_flores|q10_saude|q10_colecao|q10_hobby|q10_manutencao
    → linha_tempo (semanas adaptadas)
#11 q11                                  objeção → objecao_msg (argumento) → resolver → q12*
#12 q12_tempo|q12_formato|q12_aprender|q12_economia|q12_profundidade
    → metodo_rnf (destaque do pilar)
#13 q13                                  comprometimento → construindo → /resultado
```

## Prioridade → Resultado

| Prioridade | Template | Slug da oferta |
|------------|----------|----------------|
| floracao | Preparação para novas florações | `?perfil=floracao` |
| manutencao | Manutenção e evolução | `?perfil=manutencao` |
| recuperacao | Recuperação e fortalecimento | `?perfil=recuperacao` |
| colecao | Coleção e multiplicação | `?perfil=colecao` |
| iniciante | Primeiros passos | `?perfil=iniciante` |

A **condição inicial** (q1) e a **prioridade de aprendizado** são campos
independentes do perfil — ex.: quem tem orquídeas floridas e quer mudas
recebe `initialCondition=floridas` + `learningPriority=colecao`.
