---
id: template-helper-directives
title: Template Helper Directives
sidebar_position: 90
---

# Template Helper Directives

These directives are **helpers for Angular templates**.  
They don’t add new runtime behavior — instead, they allow Angular’s type system to correctly infer the `$implicit` variable type inside your `ng-template`.

They exist mostly for **developer experience** and **type safety**, but since many of your templates will rely on them, I document them here together.

---

## `ngxDraggableTemplate`

This directive is used to strongly type the `$implicit` context of draggable items.

```ts
@Directive({
  selector: 'ng-template[ngxDraggableTemplate]',
})
export class DraggableTemplateDirective<
  TType,
  TId,
  TDraggable extends TDraggableData<TType, TId> = TDraggableData<TType, TId>
> {
  @Input('ngxDraggableTemplate') list!: TDraggable[];
}
```


### Inputs
| Name                   | Type           | Description                                         |
| ---------------------- | -------------- | --------------------------------------------------- |
| `ngxDraggableTemplate` | `TDraggable[]` | The list of draggable items bound to this template. |


### Context
Inside the `ng-template`, Angular will infer:

```ts
interface DraggableItemContext<TType, TId, TDraggable extends TDraggableData<TType, TId>> {
  $implicit: TDraggable;
}
```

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


## `ngxBuilderBlockTemplate`

This directive helps type the `$implicit` context when working with builder blocks.

```ts
@Directive({
  selector: 'ng-template[ngxBuilderBlockTemplate]',
})
export class BuilderBlockTemplateDirective<T extends TreeItem<any>> {
  @Input('ngxBuilderBlockTemplate') blocks!: T[];
}
```


### Inputs
| Name                      | Type              | Description                        |
| ------------------------- | ----------------- | ---------------------------------- |
| `ngxBuilderBlockTemplate` | `TreeItem<any>[]` | Array of builder block tree items. |


### Context
Inside the `ng-template`, Angular will infer:

```ts
interface BuilderBlockTemplateContext<T extends TreeItem<any>> {
  $implicit: T;
}
```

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

```ts
@Directive({
  selector: 'ng-template[ngxBuilderBlockActionTemplate]',
})
export class BuilderBlockActionTemplateDirective<
  TActionId extends string = DefaultActionType
> {
  @Input('ngxBuilderBlockActionTemplate') blocks!: BlockAction<TActionId>[];
}
```


### Inputs
| Name                            | Type                       | Description                                 |
| ------------------------------- | -------------------------- | ------------------------------------------- |
| `ngxBuilderBlockActionTemplate` | `BlockAction<TActionId>[]` | Array of actions to render in the template. |


### Context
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
