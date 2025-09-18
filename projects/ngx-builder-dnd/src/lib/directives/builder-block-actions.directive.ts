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
  ViewContainerRef,
} from '@angular/core';
import { BuilderBlockHoverDirective } from './builder-block-hover.directive';
import { BuilderBlockActionsComponent } from '../components/builder-block-actions/builder-block-actions.component';
import { takeUntil } from 'rxjs';
import { BuilderBlockSelectionService } from '../services/builder-block-selection.service';
import { DraggableDropBlockDirective } from './draggable-drop-block.directive';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { DropTargetBlockDirective } from './drop-target-block.directive';
import { BaseBlockActionsDirective } from './base-block-actions.directive';

@Directive({
  selector: '[ngxBuilderBlockActions]',
})
export class BuilderBlockActionsDirective extends BaseBlockActionsDirective implements OnInit, AfterViewInit, OnDestroy {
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

  @Output() edit = new EventEmitter<void>();
  @Output() clone = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  private componentRef?: ComponentRef<BuilderBlockActionsComponent>;

  constructor(
    private viewContainerRef: ViewContainerRef,
    private injector: EnvironmentInjector,
    protected override el: ElementRef<HTMLElement>,
    protected override renderer: Renderer2,
    protected override builderBlockSelectionService: BuilderBlockSelectionService,
    @Optional() @Self() protected override hostHover: BuilderBlockHoverDirective,
    @Optional() @Self() protected override builderBlock: DraggableDropBlockDirective<BlockTreeItem<any, any>>,
    @Optional() @Self() protected override dropTargetBlockDirective?: DropTargetBlockDirective<BlockTreeItem<any, any>>,
  ) {
    super(el, renderer, builderBlockSelectionService, hostHover, builderBlock, dropTargetBlockDirective);
  }

  override onInit(): void {
    if (this.builderBlock && this._restrictDragToHandle) {
      this.initBlockActionsComponent();
    }
  }

  ngAfterViewInit(): void {
    if (this.builderBlock && this._restrictDragToHandle) {
      this.builderBlock.handle = this.componentRef.instance.dragButtonRef.nativeElement;
    }
  }

  addActionListeners(): void {
    this.componentRef.instance.edit.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this.builderBlockSelectionService.selectItem(this.dropDirective.block.id, this.el.nativeElement);
      this.hideComponent();
      this.edit.emit();
    });

    this.componentRef.instance.clone.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this.hideComponent();
      this.clone.emit();
    });

    this.componentRef.instance.delete.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this.hideComponent();
      this.delete.emit();
    });
  }

  initBlockActionsComponent(): void {
    if (!this.componentRef) {
      this.componentRef = this.viewContainerRef.createComponent(BuilderBlockActionsComponent, {
        environmentInjector: this.injector,
      });

      this.addActionListeners();

      this.el.nativeElement.appendChild(this.componentRef.location.nativeElement);
    }

    this.componentRef.setInput('inlineActionsInput', this.inlineActionsInput);
  }

  protected override showComponent(): void {
    this.initBlockActionsComponent();

    this.componentRef.setInput('show', true);
    this.componentRef.setInput('showDragHandle', this.dropTargetBlockDirective ? false : this.showDragHandle);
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
