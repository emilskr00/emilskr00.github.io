---
title: A fairy-tale storyteller for the Pepper robot
summary: Pepper tells classic fairy tales in German to residents of an elderly care home, with pauses, gestures, movement, sounds and tablet images timed to the story.
date: 2026-12-01
role: Developer
context: Robotics seminar, University of Siegen
duration: 1 semester
tags: [Human-robot interaction, Social robotics, Python]
repo: https://github.com/emilskr00/Robotics
status: in-progress
featured: true
---

## Overview

In the Robotics seminar at the University of Siegen, our group is designing a storytelling experience for
the Pepper social robot in an elderly care-home setting. Pepper tells fairy tales in German, starting with
*Schneewittchen* (Snow White), and uses speech pauses, gestures, slow movements, eye colours, sounds and images
on its tablet to keep the story lively and easy to follow. We are working on three fairy tales in total.

I am the developer in the group.

## How it works

The story runner is written in Python for Pepper's NAOqi SDK, alongside a Choregraphe project that holds the
sounds and images. Each story lives in a plain text file that the whole group can edit without touching the
code:

- Text lines are spoken. Inline tags control pauses, speaking speed and pitch for character voices.
- Commands on their own line start gestures and movements, change the eye colour, play sounds or show an
  image on the tablet.
- A `[wait]` command pauses the story until the facilitator presses Enter or touches Pepper's head, so the
  pace can follow the residents rather than a fixed script.

The runner can check a story file without a robot, rehearse on Choregraphe's virtual robot, and start from
any section of the story. The check catches mistakes such as a misspelled movement or eye colour, with the
line number, before a session rather than in front of the residents.

Pepper speaks German, but the code, comments and facilitator notes are in English and documented step by
step, so the code is easy to follow and to build on.

## Design considerations

The audience shaped the technical choices. Pepper moves slowly and gently, keeps its head steady and never
drives its base during a story. The facilitator stays in control of the pacing, and the story invites
residents to join in only as much as they like.

## Status

In progress. I will add the full case study, covering the process, design decisions and what we learned,
once the seminar wraps up.
