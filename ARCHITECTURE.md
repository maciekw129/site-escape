# Site Escape - Architectural and Technical Guidelines

This document describes the technical foundations and strict rules for the "Site Escape" project (a browser-based "escape room" game). It serves as a guide (Single Source of Truth) for developers and AI assistants generating code in this repository.

## 1. General Assumptions and System Architecture
*   **Main Architecture (Backend-heavy)**: The entire game state and logic verification (e.g., checking padlock codes) are handled exclusively on the backend. This prevents cheating via the browser inspector. The frontend acts solely as the presentation layer (View).
*   **Repository Structure**: A logical division into `/frontend` and `/backend` directories is required.

## 2. Frontend (Angular) - Strict Technical Rules
The frontend application is built based on the most modern Angular standards:

1.  **Standalone Components**: The application is 100% based on Standalone components (`standalone: true`). There is an absolute **ban on using NgModules**.
2.  **State Management & Reactivity (Signals)**: 
    * The primary reactivity mechanism for the UI and local component state is **Signals** (including `computed` and `effect`).
    * **RxJS** is to be used in a very limited manner – exclusively for handling asynchronous streams (e.g., HTTP requests, WebSockets) and mapping to Signals (e.g., `toSignal()`).
3.  **Change Detection**: Strict adherence to **`ChangeDetectionStrategy.OnPush`** is mandatory in all components without exceptions. This synergizes with Signals and provides maximum performance.
4.  **Control Flow**: HTML templates must use the new Control Flow syntax (e.g., `@if`, `@for`, `@switch`) instead of the old structural directives (`*ngIf`, `*ngFor`).
5.  **Domain-Driven Design (DDD)**: Just like on the backend, the file structure and frontend architecture must reflect the division into business domains. We avoid huge global folders (like `components` or `services`) and instead group logic, views, and state around specific business features (e.g., `/domains/game-board`, `/domains/player`).

## 3. Backend (NestJS) - Strict Technical Rules
The backend is responsible for the game logic and persistence:

1.  **Domain Organization (DDD)**: The architecture of the directory structure and modules is based on business domains (Domain-Driven Design), not on technical layers (e.g., division into `/domains/player`, `/domains/puzzle` instead of global `/controllers` or `/services`).
2.  **Layered Architecture inside Domains**: Every business domain implements an internal layered division:
    *   **Controller**: Processing input from HTTP/WebSockets and validating the structure using DTOs.
    *   **Service**: The core, independent business logic and process orchestration.
    *   **Repository**: Separation of the persistence layer. Database access is isolated within repositories.
3.  **Database & ORM**: The game state persistence is implemented in the **PostgreSQL** engine using **Prisma ORM**. All database interactions are performed using the generated Prisma client in the Repository layer.

## 4. General Code Standards (Clean Code)
Applies to every code modification and generation:
1.  **No Abbreviations**: A strict ban on using abbreviations and acronyms in variable and function names. The code must be as readable as prose.
2.  **Declarative Programming**: Declarative code (e.g., array methods) should always be preferred over imperative loops (`while`, `for`), unless specifically required by a performance bottleneck (early loop exit, etc.).
3.  **Style Guide Compliance**: Angular code must comply with the official "Angular Style Guide".
4.  **Andrej Karpathy Guidelines (Skill)**: Every implementation, feature addition, refactoring, or code review performed by an AI agent **MUST** strictly adhere to the guidelines described in the `karpathy-guidelines` skill. Changes are to be well-thought-out, surgical, free of unnecessary code overcomplication, with pre-defined success criteria.
5.  **Mandatory Curly Braces**: All conditional statements (e.g., `if`, `else`) and loops must strictly include a curly brace block `{}`. The use of shortened single-line statements without braces (even for a single instruction) is completely forbidden to guarantee full code readability.
