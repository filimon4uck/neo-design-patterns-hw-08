# 📢 Design Patterns – Homework 08: Observer for Document Rendering

This is a homework assignment for the **Design Patterns** course.

## ✨ Description
The goal of this homework is to extend the document generator (from the previous homework) by adding a **reactive layer** that allows tracking the rendering process of individual document elements.  
We introduce the **Observer** pattern so that each element (`Paragraph`, `List`, `Section`) notifies subscribers when its rendering is completed.

The core component is **`RenderEventPublisher`**, which maintains a list of subscribers and sends them notifications.  
Subscribers implement the **`RenderEventSubscriber`** interface and receive events in the form of a **`RenderContext`** object.

This makes it easy to add new logging, analytics, profiling, and notification systems without modifying the core rendering logic.

---

## 🛠 Features
- **Observer Pattern** for rendering events.
- Each document element notifies subscribers after rendering.
- **Multiple subscribers** supported:
  - `RenderLoggerSubscriber` — logs each rendered element.
  - `SummaryCollector` — counts and summarizes rendered elements.
  - `PerformanceSubscriber` — measures total rendering time.
- Easily extendable — new subscribers can be added without modifying the rendering code.

---

## 🧩 Design Pattern: Observer
**Observer Pattern** is implemented as follows:

- **Publisher**:  
  `RenderEventPublisher` — static class with methods:
  ```ts
  static subscribe(subscriber: RenderEventSubscriber): void;
  static unsubscribe(subscriber: RenderEventSubscriber): void;
  static notify(context: RenderContext): void;

## 🔌 Subscriber Interface
```ts
export interface RenderEventSubscriber {
    update(context: RenderContext): void;
}
```
## 📄 Event Context
```ts
export interface RenderContext {
    type: 'Section' | 'Paragraph' | 'List';
    content: string;
    level?: number;
    items?: string[];
    renderTime?: number;
}
```
## 👥 Concrete Subscribers
   - RenderLoggerSubscriber
   - SummaryCollector
   - PerformanceSubscriber

## 📁 File Structure
```
src/
├── main.ts
├── RenderEventPublisher.ts
├── interfaces/
│   ├── RenderEventSubscriber.ts
│   ├── RenderContext.ts
│   └── ...
├── subscribers/
│   ├── RenderLoggerSubscriber.ts
│   ├── SummaryCollector.ts
│   └── PerformanceSubscriber.ts
├── nodes/
│   └── ...
├── factories/
│   └── ...
└── renderers/
    └── ...
```
## 🚀 How to Run
1. Install dependencies
```bash
npm install
```
2.  Run the app
```bash
npx ts-node ./src/main.ts markdown output.md
```
## 🖥 Example Output

```
[Log] Rendered Paragraph (44 chars)
[Log] Rendered Paragraph (53 chars)
[Log] Rendered List (3 items)
[Log] Rendered Section ("Composite", level 2)
[Log] Rendered Paragraph (34 chars)
[Log] Rendered List (2 items)
[Log] Rendered Section ("Bridge", level 2)
[Log] Rendered Section ("Основні патерни", level 2)
[Log] Rendered Section ("Структурні патерни", level 1)
[Summary] Rendered 4 sections, 3 paragraphs, 2 lists
[Performance] Total render time: 5ms
```
## ➕ Example: Creating a New Subscriber
You can add a subscriber to send rendering events to an external service:

```ts
import { RenderEventSubscriber } from "./interfaces/RenderEventSubscriber";
import { RenderContext } from "./interfaces/RenderContext";

export class AnalyticsSubscriber implements RenderEventSubscriber {
    update(context: RenderContext): void {
        console.log(`[Analytics] Sending event: ${context.type} rendered`);
        // send to analytics API...
    }
}
```