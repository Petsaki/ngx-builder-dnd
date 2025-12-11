import React from 'react';
import Link from '@docusaurus/Link';

// Models
export const TreeStateModelLinks = {
  Index: <Link to="../models/tree-state">Tree State</Link>,
  TreeState: <Link to="../models/tree-state#treestate">TreeState</Link>,
  TreeItem: <Link to="../models/tree-state#treeitemt">TreeItem</Link>,
  TreeAction: <Link to="../models/tree-state#treeaction">TreeAction</Link>
};

export const DragSourceModelLinks = {
  Index: <Link to="../models/drag-source">Drag Source</Link>,
  DragSourceData: <Link to="../models/drag-source#dragsourcedatattype">DragSourceData&lt;TType&gt;</Link>,
  DragSourceDataWithoutGeneric: <Link to="../models/drag-source#dragsourcedatattype">DragSourceData</Link>,
  DragState: <Link to="../models/drag-source#dragstate">DragState</Link>,
};

export const ItemActionModelLinks = {
  Index: <Link to="../models/item-action">Item Action</Link>,
  ItemAction: <Link to="../models/item-action#itemactiontactionid">ItemAction&lt;TActionId&gt;</Link>,
  ItemActionWithoutGeneric: <Link to="../models/item-action#itemactiontactionid">ItemAction</Link>,
  DefaultItemActionType: <Link to="../models/item-action#defaultitemactiontype">DefaultItemActionType</Link>,
  DefaultItemActions: <Link to="../models/item-action#defaultitemactions">defaultItemActions</Link>,
};

export const DnDItemModelLinks = {
  Index: <Link to="../models/dnd-item">DnD Item</Link>,
  DnDTreeItem: <Link to="../models/dnd-item#dndtreeitemf-child">DndTreeItem</Link>,
};

export const DropOperationsLinks = {
  DropOperations: <Link to="../models/drop-operations">DropOperations</Link>,
};

export const PreviewModelLinks = {
  PreviewComponent: <Link to="../models/preview-component#previewcomponent">PreviewComponent</Link>,
};

// Directives
export const DirectiveLinks = {
  BaseDropZone: <Link to="../directives/base-drop-zone">BaseDropZoneDirective</Link>,
  DropZone: <Link to="../directives/drop-zone">DropZoneDirective</Link>,
  DragDropZone: <Link to="../directives/drag-drop-zone">DragDropZoneDirective</Link>,
  DropList: <Link to="../directives/drop-list">DropListDirective</Link>,
  DropIndicator: <Link to="../directives/drop-indicator">DropIndicatorDirective</Link>,
  AbstractItemActions: <Link to="../directives/abstract-item-actions">AbstractItemActionsDirective</Link>,
  ActionMenu: <Link to="../directives/action-menu">ActionMenuDirective</Link>,
};

// Components
export const ComponentsLinks = {
  DragSource: <Link to="../components/drag-source">DragSourceComponent</Link>,
  DragPreview: <Link to="../components/drag-preview">DragPreviewComponent</Link>,
  DragList: <Link to="../components/drag-list">DragListComponent</Link>,
}

// Core
export const CoreLinks = {
  BaseDropZone: <Link to="../core/base-drop-zone">BaseDropZone</Link>,
  DropZone: <Link to="../core/drop-zone">DropZone</Link>,
  DragDropZone: <Link to="../core/drag-drop-zone">DragDropZone</Link>,
};

// Pragmatic
export const PragmaticLinks = {
  ElementDropTargetEventBasePayload: <a target='_blank' href="https://atlassian.design/components/pragmatic-drag-and-drop/core-package/adapters/element/about#types">ElementDropTargetEventBasePayload</a>,
  ElementDropTargetGetFeedbackArgs: <a target='_blank' href="https://atlassian.design/components/pragmatic-drag-and-drop/core-package/adapters/element/about#types">ElementDropTargetGetFeedbackArgs</a>,
  Edge: <a target='_blank' href="https://atlassian.design/components/pragmatic-drag-and-drop/optional-packages/hitbox/about#closest-edge">Edge</a>,
  DropTarget: <a target='_blank' href="https://atlassian.design/components/pragmatic-drag-and-drop/core-package/drop-targets#basic-usage">dropTargetForElements</a>,
  Draggable: <a target='_blank' href="https://atlassian.design/components/pragmatic-drag-and-drop/core-package/adapters/element/about#draggable">draggable</a>,
  Combine: <a target='_blank' href="https://atlassian.design/components/pragmatic-drag-and-drop/core-package/utilities#combine">combine</a>,
  ElementDragPayload: <a target='_blank' href="https://atlassian.design/components/pragmatic-drag-and-drop/core-package/adapters/element/about#types">ElementDragPayload</a>,
  Instruction: <a target='_blank' href="https://atlassian.design/components/pragmatic-drag-and-drop/optional-packages/hitbox/about#tree-item">Instruction</a>,
}

// Template Guards

export const ItemActionTemplateLinks = {
  TemplateContext: <Link to="../template-guards/item-action#template-context">ItemActionTemplateContext</Link>,
};

export const DropListTemplateLinks = {
  TemplateContext: <Link to="../template-guards/drop-list#context">DropListTemplateContext</Link>,
};

export const DragSourceTemplateLinks = {
  Index: <Link to="../template-guards/drag-source">DragSourceTemplateDirective</Link>,
  TemplateContext: <Link to="../template-guards/drag-source#context">DragSourceTemplateContext</Link>,
};
