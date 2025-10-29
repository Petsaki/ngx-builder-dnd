import {
  AfterViewInit,
  ComponentRef,
  Directive,
  ElementRef,
  EnvironmentInjector,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Optional,
  Output,
  Renderer2,
  Self,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { HoverIndicatorDirective } from './hover-indicator.directive';
import { BuilderBlockActionsComponent } from '../components/builder-block-actions/builder-block-actions.component';
import { takeUntil } from 'rxjs';
import { ItemSelectionService } from '../services/item-selection.service';
import { DragDropZoneDirective } from './drag-drop-zone.directive';
import { DndTreeItem } from '../models/dnd-item.model';
import { DropZoneDirective } from './drop-zone.directive';
import { AbstractItemActionsDirective } from './abstract-item-actions.directive';
import { ItemAction, defaultItemActions, DefaultItemActionType } from '../models/item-action.model';
import { ItemActionTemplateContext } from '../template-guards/item-action-template.directive';

@Directive({
  selector: '[ngxActionMenu]',
})
export class ActionMenuDirective<TActionId extends string = DefaultItemActionType> extends AbstractItemActionsDirective implements OnInit, AfterViewInit, OnDestroy {
  private _inlineActionsInput = true;

  @Input('inlineActionsInput')
  get inlineActionsInput(): boolean {
    return this._inlineActionsInput;
  }

  set inlineActionsInput(value: boolean | string) {
    this._inlineActionsInput = '' + value !== 'false';
  }

  private _restrictDragToHandle = false;

  @Input('restrictDragToHandle')
  get restrictDragToHandle(): boolean {
    return this._restrictDragToHandle;
  }

  set restrictDragToHandle(value: boolean | string) {
    this._restrictDragToHandle = '' + value !== 'false';
  }

  @Input() showDragHandle = true;
  @Input() showSettingsButton = true;
  @Input() actionButtons: ItemAction<TActionId>[];
  @Input() dragButtonTemplate?: TemplateRef<any>;
  @Input() settingsButtonTemplate?: TemplateRef<any>;
  @Input() actionButtonTemplate?: TemplateRef<ItemActionTemplateContext<TActionId>>;

  @Output() actionTriggered = new EventEmitter<TActionId>();

  private componentRef?: ComponentRef<BuilderBlockActionsComponent<TActionId>>;

  constructor(
    private viewContainerRef: ViewContainerRef,
    private injector: EnvironmentInjector,
    protected override el: ElementRef<HTMLElement>,
    protected override renderer: Renderer2,
    protected override builderBlockSelectionService: ItemSelectionService,
    @Optional() @Self() protected override hoverIndicatorDirective: HoverIndicatorDirective,
    @Optional() @Self() protected override dragDropZoneDirective: DragDropZoneDirective<DndTreeItem>,
    @Optional() @Self() protected override dropZoneDirective?: DropZoneDirective<DndTreeItem>,
  ) {
    super(el, renderer, builderBlockSelectionService, hoverIndicatorDirective, dragDropZoneDirective, dropZoneDirective);
  }

  override onInit(): void {
    if (this.dragDropZoneDirective && this._restrictDragToHandle) {
      this.initBlockActionsComponent();
    }
  }

  ngAfterViewInit(): void {
    if (this.dragDropZoneDirective && this._restrictDragToHandle) {
      this.dragDropZoneDirective.handle = this.componentRef.instance.dragButtonRef.nativeElement;
    }
  }

  addActionListener(): void {
    this.componentRef.instance.actionTriggered.pipe(takeUntil(this._destroy$)).subscribe((actionType) => {
      if (!this.actionButtons) {
        const defaultAction = actionType as DefaultItemActionType;

        if (defaultAction === 'edit') this.builderBlockSelectionService.selectItem(this.zoneDirective.block.id, this.el.nativeElement);
      }

      this.actionTriggered.emit(actionType);
    });
  }

  initBlockActionsComponent(): void {
    if (!this.componentRef) {
      this.componentRef = this.viewContainerRef.createComponent(BuilderBlockActionsComponent<TActionId>, {
        environmentInjector: this.injector,
      });

      this.addActionListener();

      this.el.nativeElement.appendChild(this.componentRef.location.nativeElement);
    }

    this.componentRef.setInput('dragButtonTemplate', this.dragButtonTemplate);
    this.componentRef.setInput('settingsButtonTemplate', this.settingsButtonTemplate);
    this.componentRef.setInput('actionButtonTemplate', this.actionButtonTemplate);
    this.componentRef.setInput('actionButtons', this.actionButtons ?? defaultItemActions);
    this.componentRef.setInput('inlineActionsInput', this.inlineActionsInput);
  }

  protected override showComponent(): void {
    this.initBlockActionsComponent();

    this.componentRef.setInput('show', true);
    this.componentRef.setInput('showDragHandle', this.dropZoneDirective ? false : this.showDragHandle);
    this.componentRef.setInput('showSettingsButton', this.showSettingsButton);
  }

  protected override hideComponent(): void {
    if (this.componentRef) {
      this.componentRef.setInput('show', false);
    }
  }

  override onDestroy(): void {
    this.componentRef?.destroy();
  }
}
