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

```bash
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DndModule } from '@ngx-builder-dnd';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    DndModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

### Component TypeScript

```bash
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BlockTreeItem } from '@ngx-builder-dnd';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class AppComponent {
  list: BlockTreeItem<any>[] = [
    { id: '1', type: 'block' },
    { id: '2', type: 'block' },
    { id: '3', type: 'block' },
    { id: '4', type: 'block' },
    { id: '5', type: 'block' },
    { id: '6', type: 'block' },
    { id: '7', type: 'block' },
    { id: '8', type: 'block' },
  ];
}
```

### Component Template

```bash
<ngx-builder-drop-zone [list]="list">
  <ng-template [ngxBuilderBlockTemplate]="list" let-block>
    <div [ngxDraggableDropBlock]="block" useBrowserPreview ngxBuilderBlockHover ngxBuilderBlockDropIndicator>
      <div>{{ 'Block ID: ' + block.id }}</div>
    </div>
  </ng-template>
</ngx-builder-drop-zone>
```

:::tip[Next Steps]

Explore the **[Examples](./examples.md)** for more advanced use cases, or check the **[API Reference](./category/api)** to dive deeper!

:::
