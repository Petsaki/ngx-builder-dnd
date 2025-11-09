---
sidebar_position: 2
---

# Get Started

## Installation

`ngx-builder-dnd` is available on the npm registry and works with **`Angular 15 <= 18`**.

## Install via npm

```bash
npm install ngx-builder-dnd@latest
```

---

## Minimal Example: Reorderable List

Once installed, you can create a simple drag-and-drop list that users can reorder.

### Import the Module

```ts title="app.module.ts"
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
// highlight-next-line
import { DndModule } from '@ngx-builder-dnd';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    // highlight-next-line
    DndModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

### Component TypeScript

```ts title="app.component.ts"
import { ChangeDetectionStrategy, Component } from '@angular/core';
// highlight-next-line
import { DndTreeItem } from '@ngx-builder-dnd';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class AppComponent {
  // highlight-start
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
  // highlight-end
}
```

### Component Template

```html title="app.component.html"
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

:::tip[Next Steps]

Explore the **[Example](./example.mdx)** for more advanced use cases, or check the **[API Reference](./apis/directives/drop-list)** to dive deeper!

:::
