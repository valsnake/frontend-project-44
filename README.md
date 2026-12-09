### Hexlet tests and linter status:
[![Actions Status](https://github.com/valsnake/frontend-project-44/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/valsnake/frontend-project-44/actions)

[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=valsnake_frontend-project-44&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=valsnake_frontend-project-44)

«Игры разума» — учебный проект Хекслета с пятью консольными играми на JavaScript. Для победы нужно дать три правильных ответа подряд. При первой ошибке игра показывает правильный ответ и заканчивается.

## Минимальные требования

Node.js 20.19 или новее в ветке 20 либо Node.js 22.12 и выше. Для установки нужны npm и Make.

## Установка

В папке проекта установи зависимости.

```sh
make install
```

Команды `make` запускают игры из папки проекта. Чтобы запускать игры по имени команды из любого каталога, подключи пакет через npm.

```sh
npm link
brain-even
```

## Игры и записи прохождения

| Шаг | Игра | Запуск из проекта | Asciinema |
| --- | --- | --- | --- |
| 6 | Проверка на чётность | `make brain-even` | [Установка, победа и поражение](demos/brain-even.cast) |
| 7 | Калькулятор | `make brain-calc` | [Победа и поражение](demos/brain-calc.cast) |
| 8 | Наибольший общий делитель | `make brain-gcd` | [Победа и поражение](demos/brain-gcd.cast) |
| 9 | Арифметическая прогрессия | `make brain-progression` | [Победа и поражение](demos/brain-progression.cast) |
| 10 | Простое ли число? | `make brain-prime` | [Победа и поражение](demos/brain-prime.cast) |

Записи можно открыть локально с помощью Asciinema.

```sh
asciinema play demos/brain-even.cast
```

## Проверка кода

```sh
make lint
```