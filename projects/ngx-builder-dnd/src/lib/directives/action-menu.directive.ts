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
import { ItemActionsComponent } from '../components/item-actions/item-actions.component';
import { takeUntil } from 'rxjs';
import { ItemSelectionService } from '../services/item-selection.service';
import { DragDropZoneDirective } from './drag-drop-zone.directive';
import { DndTreeItem } from '../models/dnd-item.model';
import { DropZoneDirective } from './drop-zone.directive';
import { AbstractItemActionsDirective } from './abstract-item-actions.directive';
import { ItemAction, defaultItemActions, DefaultItemActionType } from '../models/item-action.model';
import { ItemActionTemplateContext } from '../template-guards/item-action-template.directive';
import { ItemHoverService } from '../services/item-hover.service';
import { isTouchDevice } from '../utils/device.utils';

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

  private componentRef?: ComponentRef<ItemActionsComponent<TActionId>>;

  constructor(
    private viewContainerRef: ViewContainerRef,
    private injector: EnvironmentInjector,
    protected override el: ElementRef<HTMLElement>,
    protected override renderer: Renderer2,
    protected override itemSelectionService: ItemSelectionService,
    private hoverService: ItemHoverService,
    @Optional() @Self() protected override hoverIndicatorDirective: HoverIndicatorDirective,
    @Optional() @Self() protected override dragDropZoneDirective: DragDropZoneDirective<DndTreeItem>,
    @Optional() @Self() protected override dropZoneDirective?: DropZoneDirective<DndTreeItem>,
  ) {
    super(el, renderer, itemSelectionService, hoverIndicatorDirective, dragDropZoneDirective, dropZoneDirective);
  }

  override onInit(): void {
    if (this.dragDropZoneDirective && this._restrictDragToHandle) {
      this.initItemActionsComponent();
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

        if (defaultAction === 'edit') this.itemSelectionService.selectItem(this.zoneDirective.item.id, this.el.nativeElement);
      }

      this.actionTriggered.emit(actionType);
    });
  }

  initItemActionsComponent(): void {
    if (this.componentRef) return;

    this.componentRef = this.viewContainerRef.createComponent(ItemActionsComponent<TActionId>, {
      environmentInjector: this.injector,
    });

    this.addActionListener();

    this.el.nativeElement.appendChild(this.componentRef.location.nativeElement);

    this.componentRef.setInput('dragButtonTemplate', this.dragButtonTemplate);
    this.componentRef.setInput('settingsButtonTemplate', this.settingsButtonTemplate);
    this.componentRef.setInput('actionButtonTemplate', this.actionButtonTemplate);
    this.componentRef.setInput('actionButtons', this.actionButtons ?? defaultItemActions);
    this.componentRef.setInput('inlineActionsInput', this.inlineActionsInput);
  }

  protected override showComponent(): void {
    this.initItemActionsComponent();

    if (this.componentRef.instance.show) {
      if (!isTouchDevice) return;

      if (!this.componentRef.instance.settingsMenuRef?.nativeElement) return;

      if (this.componentRef.instance.settingsMenuRef.nativeElement.contains(this.hoverService.hoveredElement)) return;

      this.componentRef.instance.hideSettings();
      this.componentRef.instance.toggleChangeDetection();

      return;
    }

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
