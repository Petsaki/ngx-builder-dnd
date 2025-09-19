import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { BlockActionsAnimation } from '../../animations/builder-block-actions.animation';
import { BlockAction } from '../../models/block_action_model';

@Component({
  selector: 'ngx-builder-block-actions',
  templateUrl: './builder-block-actions.component.html',
  styleUrls: ['./builder-block-actions.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [BlockActionsAnimation],
})
export class BuilderBlockActionsComponent implements OnChanges {
  @Input() show = false;
  @Input() inlineActionsInput = false;
  @Input() showDragHandle = true;
  @Input() showSettingsButton = true;

  @Output() edit = new EventEmitter<void>();
  @Output() clone = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  @ViewChild('dragButton', { static: false, read: ElementRef }) dragButtonRef: ElementRef<HTMLButtonElement>;

  readonly tooltipClass = 'lp-builder-block-actions__tooltip';
  readonly tooltipShowDelay = 500;
  readonly moveTooltip = 'Move';
  readonly editTooltip = 'Edit';
  readonly cloneTooltip = 'Clone';
  readonly deleteTooltip = 'Delete';

  showSettingsMenu = false;
  isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  actionButtons: BlockAction[] = [
    {
      icon: 'edit',
      tooltip: this.editTooltip,
      ariaLabel: 'Edit Block',
      action: () => this.editBlock(),
    },
    {
      icon: 'content_copy',
      tooltip: this.cloneTooltip,
      ariaLabel: 'Clone Block',
      action: () => this.cloneBlock(),
    },
    {
      icon: 'delete',
      tooltip: this.deleteTooltip,
      ariaLabel: 'Delete Block',
      action: () => this.deleteBlock(),
    },
  ];

  constructor() {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['show'] && !changes['show']?.currentValue) {
      this.hideSettings();
    }
  }

  toggleSettingsMenu(): void {
    if (!this.isTouchDevice) return;

    this.showSettingsMenu = true;
  }

  onMouseEnter(): void {
    if (!this.isTouchDevice) {
      this.showSettingsMenu = true;
    }
  }

  onMouseLeave(): void {
    if (!this.isTouchDevice) {
      this.hideSettings();
    }
  }

  hideSettings(): void {
    this.showSettingsMenu = false;
  }

  editBlock(): void {
    this.edit.emit();
  }

  cloneBlock(): void {
    this.hideSettings();
    this.clone.emit();
  }

  deleteBlock(): void {
    this.hideSettings();
    this.delete.emit();
  }

  cancelDragging(e: MouseEvent): void {
    e.preventDefault();
    e.stopPropagation();
  }
}
