import {
  AfterViewInit,
  ComponentRef,
  Directive,
  ElementRef,
  EnvironmentInjector,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  OnInit,
  Optional,
  Output,
  Self,
  ViewContainerRef,
} from '@angular/core';
import { BuilderBlockHoverDirective } from './builder-block-hover.directive';
import { BuilderBlockActionsComponent } from '../components/builder-block-actions/builder-block-actions.component';
import { Subject, takeUntil } from 'rxjs';
import { BuilderBlockSelectionService } from '../services/builder-block-selection.service';
import { DraggableDropBlockDirective } from './draggable-drop-block.directive';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { DropTargetBlockDirective } from './drop-target-block.directive';

@Directive({
  selector: '[ngxBuilderBlockActions]',
})
export class BuilderBlockActionsDirective implements OnInit, AfterViewInit, OnDestroy {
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

  private dropDirective: DraggableDropBlockDirective<BlockTreeItem<any, any>> | DropTargetBlockDirective<BlockTreeItem<any, any>>;

  private readonly _destroy$ = new Subject<void>();

  constructor(
    private viewContainerRef: ViewContainerRef,
    private el: ElementRef<HTMLElement>,
    private injector: EnvironmentInjector,
    private builderBlockSelectionService: BuilderBlockSelectionService,
    @Optional() @Self() private hostHover: BuilderBlockHoverDirective,
    @Optional() @Self() private builderBlock: DraggableDropBlockDirective<BlockTreeItem<any, any>>,
    @Optional() @Self() private dropTargetBlockDirective?: DropTargetBlockDirective<BlockTreeItem<any, any>>,
  ) {}

  @HostListener('dblclick', ['$event'])
  onDbClick(event: MouseEvent): void {
    event.stopPropagation();
    this.builderBlockSelectionService.selectItem(this.dropDirective.block.id, this.el.nativeElement);
  }

  ngOnInit(): void {
    this.dropDirective = this.builderBlock ?? this.dropTargetBlockDirective;

    if (!this.dropDirective) {
      throw Error('BuilderBlockActionsDirective: No compatible directive found. (DraggableDropBlockDirective or dropTargetBlockDirective)');
    }

    if (!this.hostHover) {
      throw Error('No provider found for BuilderBlockHoverDirective.');
    }

    if (this.builderBlock && this._restrictDragToHandle) {
      this.showComponent();
    }

    this.hostHover.isHovered$.pipe(takeUntil(this._destroy$)).subscribe((isHovered) => {
      if (isHovered) {
        this.showComponent();
      } else {
        this.hideComponent();
      }
    });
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

  private showComponent(): void {
    if (!this.componentRef) {
      this.componentRef = this.viewContainerRef.createComponent(BuilderBlockActionsComponent, {
        environmentInjector: this.injector,
      });

      this.addActionListeners();

      this.el.nativeElement.appendChild(this.componentRef.location.nativeElement);
    }

    this.componentRef.setInput('show', true);
    this.componentRef.setInput('showDragHandle', this.dropTargetBlockDirective ? false : this.showDragHandle);
    this.componentRef.setInput('showSettingsButton', this.showSettingsButton);
    this.componentRef.setInput('inlineActionsInput', this.inlineActionsInput);
  }

  private hideComponent(): void {
    if (this.componentRef) {
      this.componentRef.setInput('show', false);
    }
  }

  ngOnDestroy(): void {
    this.componentRef?.destroy();
    this._destroy$.next();
    this._destroy$.complete();
  }
}
