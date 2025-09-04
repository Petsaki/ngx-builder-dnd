// Angular
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Material
// import { MatIconModule } from '@angular/material/icon';
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { MatButtonModule } from '@angular/material/button';

// Services
import { BuilderBlockSelectionService } from './services/builder-block-selection.service';
import { BuilderBlockHoverService } from './services/builder-block-hover.service';
import { BuilderBlocksSandbox } from './sandboxes/builder-blocks.sandbox';

// Directives
import { BuilderBlockActionsDirective } from './directives/builder-block-actions.directive';
import { BuilderBlockDropIndicatorDirective } from './directives/builder-block-drop-indicator.directive';
import { BuilderBlockHoverDirective } from './directives/builder-block-hover.directive';
import { DraggableDropBlockDirective } from './directives/draggable-drop-block.directive';
import { DropTargetBlockDirective } from './directives/drop-target-block.directive';
import { BuilderDropZoneDirective } from './directives/builder-drop-zone.directive';
import { BuilderBlockTemplateDirective } from './directives/builder-block-template.directive';

// Components
import { BuilderBlockActionsComponent } from './components/builder-block-actions/builder-block-actions.component';
import { DragItemPreviewComponent } from './components/drag-item-preview/drag-item-preview.component';
import { DropIndicatorComponent } from './components/drop-indicator/drop-indicator.component';
import { DraggableItemComponent } from './components/draggable-item/draggable-item.component';
import { DraggableTemplateDirective } from './directives/draggable-template.directive';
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
    BuilderBlockActionsDirective,
    BuilderBlockDropIndicatorDirective,
    BuilderBlockHoverDirective,
    DraggableDropBlockDirective,
    DropTargetBlockDirective,
    DraggableTemplateDirective,
    BuilderDropZoneDirective,
    BuilderBlockTemplateDirective,
  ],
  exports: [
    BuilderBlockActionsComponent,
    DragItemPreviewComponent,
    DropIndicatorComponent,
    DraggableItemComponent,
    BuilderDropZoneComponent,
    DraggableItemsComponent,
    BuilderBlockActionButtonComponent,
    BuilderBlockActionsDirective,
    BuilderBlockDropIndicatorDirective,
    BuilderBlockHoverDirective,
    DraggableDropBlockDirective,
    DropTargetBlockDirective,
    DraggableTemplateDirective,
    BuilderDropZoneDirective,
    BuilderBlockTemplateDirective,
  ],
  providers: [BuilderBlockSelectionService, BuilderBlockHoverService, BuilderBlocksSandbox],
})
export class DndModule {}
