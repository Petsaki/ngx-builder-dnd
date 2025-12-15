<div align="center">
<img src="src/assets/icons/ngx_builder_dnd_logo.svg" alt="ngx-builder-dnd logo" height="256" width="256">

_Directive-driven drag and drop for modern Angular apps_

[📖 **Documentation**](https://petsaki.github.io/ngx-builder-dnd) | [🎮 **Example**](https://stackblitz.com/fork/github/Petsaki/ngx-builder-dnd)

</div>

<br/>

## Table of contents
1. [About](#about)
2. [Features](#features)
3. [Compatibility](#compatibility)
4. [Installation](#installation)
5. [Acknowledgements](#acknowledgements)
6. [License](#license)

## About
`ngx-builder-dnd` is a directive-driven Angular implementation of the **Pragmatic Drag and Drop** engine. Wrapped in Angular-native directives and patterns, it exposes the same low-level events, actions, and behaviors.

You keep full control of templates and styling while the library handles all drag logic, making it suitable for reorderable lists, editors, dashboards, and nested builders.
The result is a clean, extensible, Angular-first API for building custom drag-and-drop experiences without boilerplate.

Check our [Getting started guide](https://petsaki.github.io/ngx-builder-dnd/docs/get-started) if it's your first project with `ngx-builder-dnd`.

## Features
- 🧩 **Directive-first Angular API** - no custom components, fully template-driven

- ⚙️ **Implements Pragmatic Drag & Drop** - predictable, safe, constraint-aware behavior

- 🎨 **Full control over markup & styling** - includes default styles, all fully optional.

- 🔁 **Supports trees, lists, builders & nested structures**

- 📦 **No external dependencies beyond Angular**

- 🧠 **Strong TypeScript types for all drag events and structures**

- 🔍 **Low-level drag lifecycle events** for deep customization

## Compatibility

`ngx-builder-dnd` has only the Angular as dependency:

| ngx-builder-dnd | Angular        |
|-----------------|----------------|
| 0.0.1           | 15.x - 17.x    |


---

## Installation

```bash
npm install ngx-builder-dnd@latest
```

Add the module to your component or feature:

```ts
import { NgxBuilderDndModule } from 'ngx-builder-dnd';

@NgModule({
  imports: [NgxBuilderDndModule]
})
export class AppModule {}
```



### Component TypeScript

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DndTreeItem } from 'ngx-builder-dnd';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class AppComponent {
  list: DndTreeItem[] = [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
    { id: '7' },
    { id: '8' },
  ];
}
```

### Component Template
```html
<ngx-drag-list
  [list]="list">
  <ng-template
    [ngxDropListTemplate]="list"
    let-item>
    <div
      [ngxDragDropZone]="item"
      useBrowserPreview
      ngxItemHover
      ngxDropIndicator>
      <div>{{ 'Item ID: ' + item.id }}</div>
    </div>
  </ng-template>
</ngx-drag-list>
```

---

## Acknowledgements

This library is heavily inspired by the ideas and structure of **Pragmatic drag and drop** by Atlassian.
Their work on safe, predictable, low-level drag systems served as the foundation for this Angular-native implementation.


---

## License

MIT License

Copyright (c) 2025 Giatsidis Marios

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
