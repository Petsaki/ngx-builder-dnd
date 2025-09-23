import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, TemplateRef, ViewChild } from '@angular/core';
import { BlockActionsAnimation } from '../../animations/builder-block-actions.animation';
import { BlockAction } from '../../models/block_action_model';
import { BuilderBlockActionTemplateContext } from '../../directives/builder-block-action-template.directive';

@Component({
  selector: 'ngx-builder-block-actions',
  templateUrl: './builder-block-actions.component.html',
  styleUrls: ['./builder-block-actions.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [BlockActionsAnimation],
})
export class BuilderBlockActionsComponent<TActionId extends string> implements OnChanges {
  @Input() show = false;
  @Input() inlineActionsInput = false;
  @Input() showDragHandle = true;
  @Input() showSettingsButton = true;
  @Input() actionButtons: BlockAction<TActionId>[];
  @Input() dragButtonTemplate?: TemplateRef<any>;
  @Input() settingsButtonTemplate?: TemplateRef<any>;
  @Input() actionButtonTemplate?: TemplateRef<BuilderBlockActionTemplateContext<TActionId>>;

  @Output() actionTriggered = new EventEmitter<TActionId>();

  @ViewChild('dragButton', { static: false, read: ElementRef }) dragButtonRef: ElementRef<HTMLButtonElement>;

  readonly moveTooltip = 'Move';

  showSettingsMenu = false;
  isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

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

  onAction(e: MouseEvent, actionType: TActionId, index: number): void {
    e.stopPropagation();

    if (index || this.isTouchDevice) this.hideSettings();

    this.actionTriggered.emit(actionType);
  }

  cancelDragging(e: MouseEvent): void {
    e.preventDefault();
    e.stopPropagation();
  }
}
