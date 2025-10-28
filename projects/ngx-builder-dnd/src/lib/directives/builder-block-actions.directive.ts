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
import { BuilderBlockSelectionService } from '../services/builder-block-selection.service';
import { DragDropZoneDirective } from './drag-drop-zone.directive';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { DropZoneDirective } from './drop-zone.directive';
import { BaseBlockActionsDirective } from './base-block-actions.directive';
import { BlockAction, defaultActions, DefaultActionType } from '../models/block_action_model';
import { BuilderBlockActionTemplateContext } from './builder-block-action-template.directive';

@Directive({
  selector: '[ngxBuilderBlockActions]',
})
export class BuilderBlockActionsDirective<TActionId extends string = DefaultActionType> extends BaseBlockActionsDirective implements OnInit, AfterViewInit, OnDestroy {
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
  @Input() actionButtons: BlockAction<TActionId>[];
  @Input() dragButtonTemplate?: TemplateRef<any>;
  @Input() settingsButtonTemplate?: TemplateRef<any>;
  @Input() actionButtonTemplate?: TemplateRef<BuilderBlockActionTemplateContext<TActionId>>;

  @Output() actionTriggered = new EventEmitter<TActionId>();

  private componentRef?: ComponentRef<BuilderBlockActionsComponent<TActionId>>;

  constructor(
    private viewContainerRef: ViewContainerRef,
    private injector: EnvironmentInjector,
    protected override el: ElementRef<HTMLElement>,
    protected override renderer: Renderer2,
    protected override builderBlockSelectionService: BuilderBlockSelectionService,
    @Optional() @Self() protected override hoverIndicatorDirective: HoverIndicatorDirective,
    @Optional() @Self() protected override dragDropZoneDirective: DragDropZoneDirective<BlockTreeItem>,
    @Optional() @Self() protected override dropZoneDirective?: DropZoneDirective<BlockTreeItem>,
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
        const defaultAction = actionType as DefaultActionType;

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
    this.componentRef.setInput('actionButtons', this.actionButtons ?? defaultActions);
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
