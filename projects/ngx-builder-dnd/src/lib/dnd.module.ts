// Angular
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Services
import { BuilderBlockSelectionService } from './services/builder-block-selection.service';
import { BuilderBlockHoverService } from './services/builder-block-hover.service';
import { BuilderBlocksSandbox } from './sandboxes/builder-blocks.sandbox';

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
import { BuilderBlockActionsComponent } from './components/builder-block-actions/builder-block-actions.component';
import { DragItemPreviewComponent } from './components/drag-item-preview/drag-item-preview.component';
import { DropIndicatorComponent } from './components/drop-indicator/drop-indicator.component';
import { DraggableItemComponent } from './components/draggable-item/draggable-item.component';
import { BuilderDropZoneComponent } from './components/builder-drop-zone/builder-drop-zone.component';
import { DraggableItemsComponent } from './components/draggable-items/draggable-items.component';
import { BuilderBlockActionButtonComponent } from './components/builder-block-action-button/builder-block-action-button.component';

@NgModule({
  imports: [CommonModule],
  declarations: [
    BuilderBlockActionsComponent,
    DragItemPreviewComponent,
    DropIndicatorComponent,
    DraggableItemComponent,
    BuilderDropZoneComponent,
    DraggableItemsComponent,
    BuilderBlockActionButtonComponent,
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
  ],
  exports: [
    BuilderBlockActionsComponent,
    DragItemPreviewComponent,
    DropIndicatorComponent,
    DraggableItemComponent,
    BuilderDropZoneComponent,
    DraggableItemsComponent,
    BuilderBlockActionButtonComponent,
    ActionMenuDirective,
    DropIndicatorDirective,
    HoverIndicatorDirective,
    DragDropZoneDirective,
    DropZoneDirective,
    DragSourceTemplateDirective,
    DropListDirective,
    DropListTemplateDirective,
    ItemActionTemplateDirective,
  ],
  providers: [BuilderBlockSelectionService, BuilderBlockHoverService, BuilderBlocksSandbox],
})
export class DndModule {}
