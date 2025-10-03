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
import { BlockTreeItem } from '@ngx-builder-dnd';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class AppComponent {
  // highlight-next-line
  list: BlockTreeItem<any>[] = [
    // highlight-next-line
    { id: '1', type: 'block' },
    // highlight-next-line
    { id: '2', type: 'block' },
    // highlight-next-line
    { id: '3', type: 'block' },
    // highlight-next-line
    { id: '4', type: 'block' },
    // highlight-next-line
    { id: '5', type: 'block' },
    // highlight-next-line
    { id: '6', type: 'block' },
    // highlight-next-line
    { id: '7', type: 'block' },
    // highlight-next-line
    { id: '8', type: 'block' },
    // highlight-next-line
  ];
}
```

### Component Template

```html title="app.component.html"
<ngx-builder-drop-zone [list]="list">
  <ng-template [ngxBuilderBlockTemplate]="list" let-block>
    <div [ngxDraggableDropBlock]="block" useBrowserPreview ngxBuilderBlockHover ngxBuilderBlockDropIndicator>
      <div>{{ 'Block ID: ' + block.id }}</div>
    </div>
  </ng-template>
</ngx-builder-drop-zone>
```

:::tip[Next Steps]

Explore the **[Example](./examples.mdx)** for more advanced use cases, or check the **[API Reference](./category/api)** to dive deeper!

:::
