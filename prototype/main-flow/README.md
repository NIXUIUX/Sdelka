# Сделка.рф · Основной флоу

Рабочий прототип для дальнейших правок. Старт 04.12.2026 — копия флоу С c32 (ветка `prototype-c-v1`).

- Живой прототип: https://claude.ai/artifact/7w18e9HSt58tcy64oZDiDQ
- Исходная версия (флоу С c32, заморожена): https://claude.ai/artifact/7by3x3nXpBkgm46FnAzYXh

Сборка: `python3 build.py` → `sdelka-main.html` (app.js + base.css + extra.css в один файл).

Документы: [с чего начать](../../HANDOFF.md) · [как устроен код](ARCHITECTURE.md) · [решения с бизнесом](DECISIONS.md)

Офлайн-копия и тесты: `npm i --no-save react@18.3.1 react-dom@18.3.1 htm@3.1.1 playwright` → `python3 local.py` → `node scenarios.test.cjs`, `node rerun.test.cjs`

## Версии

| Версия | Где лежит | Дата | Что это |
|---|---|---|---|
| m0 | `main` | 04.12.2026 | Копия флоу С c32 без изменений |
