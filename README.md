# Grok Interactive Narrative & Visual RPG Engine

An experimental browser-based interactive visual novel and dynamic text RPG engine designed to leverage xAI's **Grok** models for real-time narrative generation, character persona consistency, and structured state tracking.

## Project Overview

Traditional visual novels rely on rigid, pre-written dialogue trees. This project explores a generative architecture where Grok acts as the core Game Master (GM), dynamically managing:
- **Multi-turn Persona Consistency:** Maintaining distinct character personalities, speech patterns, and historical memory across long sessions.
- **Structured JSON State Tracking:** Outputting deterministic JSON payloads alongside narrative text to update character affinity, inventory, and scene triggers in real time.
- **Visual Prompt Translation:** Converting narrative scene descriptions into structured image-generation prompts for consistent visual rendering.

## System Architecture (WIP)

```text
[Player Input] 
      │
      ▼
[Frontend Web Canvas UI] ──► [Context & State Manager]
                                     │
                                     ▼
                           [xAI Grok API (LLM)]
                                     │
                 ┌───────────────────┴───────────────────┐
                 ▼                                       ▼
      [Narrative Dialogue Stream]             [JSON State & Scene Data]
Roadmap

    [x] Core HTML5 Canvas & dialogue UI layout prototype

    [x] Structured System Prompt & JSON schema design

    [ ] xAI Grok API integration for low-latency streaming responses

    [ ] Public web demo release

Tech Stack

    Frontend: HTML5 Canvas, Vanilla JavaScript, CSS3

    AI Engine: xAI Grok API (Structured Outputs & Roleplay Inference)
