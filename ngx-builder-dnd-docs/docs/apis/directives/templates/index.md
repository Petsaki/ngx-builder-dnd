---
id: template-helper-directives
title: Template Helper Directives
sidebar_position: 90
---

import Usage from '@site/src/components/Usage';

# Template Helper Directives

These directives are **helpers for Angular templates**.  
They don’t add new runtime behavior but instead, they allow Angular’s type system to correctly infer the `$implicit` variable type inside your `ng-template`.

They exist mostly for **developer experience** and **type safety**, but since many of your templates will rely on them, I document them here together.

---

## `Draggable`

This directive is used to strongly type the `$implicit` context of draggable items.

<Usage selector="ngxDraggableTemplate"/>

---

### API Reference

#### Inputs
| Name                                | Default | Description                                         |
|-------------------------------------|---------|-----------------------------------------------------|
| `ngxDraggableTemplate: TDraggable[]` | -       | The list of draggable items bound to this template. |


#### Context
Inside the `ng-template`, Angular will infer:

```ts
interface DraggableItemContext<TType, TId, TDraggable extends TDraggableData<TType, TId>> {
  $implicit: TDraggable;
}
```

---

### Example

```html
<ng-template ngxDraggableTemplate [ngxDraggableTemplate]="items" let-item>
  <div class="draggable">{{ item.name }}</div>
</ng-template>
```

:::info Related
Used together with the [`DraggableDropBlockDirective`](./../draggable-drop-block.mdx)
:::

---


## `Builder Block`

This directive helps type the `$implicit` context when working with builder blocks.

<Usage selector="ngxBuilderBlockTemplate"/>

### API Reference

---

#### Inputs
| Name                                     | Default | Description                        |
|------------------------------------------|---------|------------------------------------|
| `ngxBuilderBlockTemplate: TreeItem<any>[]` | -       | Array of builder block tree items. |


#### Context
Inside the `ng-template`, Angular will infer:

```ts
interface BuilderBlockTemplateContext<T extends TreeItem<any>> {
  $implicit: T;
}
```

---

### Example

```html
<ng-template ngxBuilderBlockTemplate [ngxBuilderBlockTemplate]="blocks" let-block>
  <div class="block">{{ block.id }}</div>
</ng-template>
```

:::info Related
Typically used together with [`DropTargetBlockDirective`](./../drop-target-block.mdx)
:::

---


## `ngxBuilderBlockActionTemplate`

This directive provides typing support for block actions.

<Usage selector="ngxBuilderBlockTemplate"/>

---

### API Reference

#### Inputs
| Name                                         | Default | Description                                 |
|----------------------------------------------|---------|---------------------------------------------|
| `ngxBuilderBlockActionTemplate: BlockAction<TActionId>[]` | -       | Array of actions to render in the template. |


#### Context
Inside the `ng-template`, Angular will infer:

```ts
interface BuilderBlockActionTemplateContext<TActionId extends string> {
  $implicit: BlockAction<TActionId>;
}
```

### Example

```html
<ng-template
  ngxBuilderBlockActionTemplate
  [ngxBuilderBlockActionTemplate]="actions"
  let-action
>
  <button>{{ action.label }}</button>
</ng-template>
```

:::info Related
See the [`BuilderBlockActionsDirective`](./../builder-actions.mdx) for the full implementation of block actions.
:::

---
