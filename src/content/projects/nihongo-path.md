---
title: Nihongo path
summary: A spaced-repetition app for learning Japanese, from hiragana and katakana to first words, everyday phrases and beginner kanji, built as a single HTML file.
date: 2026-12-01
role: Designer and developer
context: Personal project
tags: [Learning design, Web development]
repo: https://github.com/emilskr00/nihongo-path
status: completed
---

## Overview

I built Nihongo path for my own Japanese study. It guides a learner from the kana to first words, everyday
phrases and beginner (JLPT N5) kanji, and schedules reviews so that items come back just as they are about
to be forgotten.

## How it works

- **Small lessons.** New items come in batches of 5 to 15, each followed by a short quiz.
- **Spaced reviews.** Items return after 4 hours, 8 hours, 1 day, 2 days, 1 week, 2 weeks, 1 month and
  4 months. A wrong answer moves an item back a stage or two.
- **Three ways to answer.** Type the reading in romaji with a live kana preview, pick the meaning from four
  choices, or write the character on a drawing pad and compare it with the correct one.
- **A path in 14 steps.** The path runs through three stages: kana, then first words and phrases, then kanji
  and core words. Each step opens once 80% of the step before it is familiar.
- **Motivation and feedback.** Audio for words and phrases, a streak, a 14-day activity chart and a progress
  overview.

The content covers 224 kana, 51 hiragana words, 40 katakana loanwords, 30 phrases, 62 core words and 96 kanji.

## Design choices

The app is one self-contained HTML file, so it is easy to run anywhere. It can save progress in the browser,
or sync it across devices when published as a Claude artifact. Small batches, frequent feedback and a visible
path are there to keep daily practice short and manageable.
