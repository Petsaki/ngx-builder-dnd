// Angular
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Services
import { ItemSelectionService } from './services/item-selection.service';
import { ItemHoverService } from './services/item-hover.service';
import { TreeStateService } from './services/tree-state.service';

// Directives
import { ActionMenuDirective } from './directives/action-menu.directive';
import { DropIndicatorDirective } from './directives/drop-indicator.directive';
import { HoverIndicatorDirective } from './directives/hover-indicator.directive';
import { DragDropZoneDirective } from './directives/drag-drop-zone.directive';
import { DropZoneDirective } from './directives/drop-zone.directive';
import { DropListDirective } from './directives/drop-list.directive';
import { ClickOutsideDirective } from './directives/click-outside.directive';

// Template Guards
import { DragSourceTemplateDirective } from './template-guards/drag-source-template.directive';
import { DropListTemplateDirective } from './template-guards/drop-list-template.directive';
import { ItemActionTemplateDirective } from './template-guards/item-action-template.directive';

// Components
import { ItemActionsComponent } from './components/item-actions/item-actions.component';
import { DragPreviewComponent } from './components/drag-preview/drag-preview.component';
import { DropIndicatorComponent } from './components/drop-indicator/drop-indicator.component';
import { DragSourceComponent } from './components/drag-source/drag-source.component';
import { DragListComponent } from './components/drag-list/drag-list.component';
import { DragSourceListComponent } from './components/drag-source-list/drag-source-list.component';
import { ItemActionButtonComponent } from './components/item-action-button/item-action-button.component';
import { DropEdgeIndicatorComponent } from './components/drop-edge-indicator/drop-edge-indicator.component';
import { DropCombineIndicatorComponent } from './components/drop-combine-indicator/drop-combine-indicator.component';

@NgModule({
  imports: [CommonModule],
  declarations: [
    ItemActionsComponent,
    DragPreviewComponent,
    DropIndicatorComponent,
    DragSourceComponent,
    DragListComponent,
    DragSourceListComponent,
    ItemActionButtonComponent,
    ActionMenuDirective,
    DropIndicatorDirective,
    HoverIndicatorDirective,
    DragDropZoneDirective,
    DropZoneDirective,
    DragSourceTemplateDirective,
    DropListDirective,
    DropListTemplateDirective,
    ItemActionTemplateDirective,
    ClickOutsideDirective,
    DropEdgeIndicatorComponent,
    DropCombineIndicatorComponent,
  ],
  exports: [
    ItemActionsComponent,
    DragPreviewComponent,
    DropIndicatorComponent,
    DragSourceComponent,
    DragListComponent,
    DragSourceListComponent,
    ItemActionButtonComponent,
    ActionMenuDirective,
    DropIndicatorDirective,
    HoverIndicatorDirective,
    DragDropZoneDirective,
    DropZoneDirective,
    DragSourceTemplateDirective,
    DropListDirective,
    DropListTemplateDirective,
    ItemActionTemplateDirective,
    DropEdgeIndicatorComponent,
    DropCombineIndicatorComponent,
  ],
  providers: [ItemSelectionService, ItemHoverService, TreeStateService],
})
export class DndModule {}
