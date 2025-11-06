import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, TemplateRef, ViewChild } from '@angular/core';
import { ItemActionsAnimation } from '../../animations/item-actions.animation';
import { ItemAction } from '../../models/item-action.model';
import { ItemActionTemplateContext } from '../../template-guards/item-action-template.directive';
import { isTouchDevice } from '../../utils/device.utils';

@Component({
  selector: 'ngx-item-actions',
  templateUrl: './item-actions.component.html',
  styleUrls: ['./item-actions.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [ItemActionsAnimation],
})
export class ItemActionsComponent<TActionId extends string> implements OnChanges {
  @Input() show = false;
  @Input() inlineActionsInput = false;
  @Input() showDragHandle = true;
  @Input() showSettingsButton = true;
  @Input() actionButtons: ItemAction<TActionId>[];
  @Input() dragButtonTemplate?: TemplateRef<any>;
  @Input() settingsButtonTemplate?: TemplateRef<any>;
  @Input() actionButtonTemplate?: TemplateRef<ItemActionTemplateContext<TActionId>>;

  @Output() actionTriggered = new EventEmitter<TActionId>();

  @ViewChild('dragButton', { static: false, read: ElementRef }) dragButtonRef: ElementRef<HTMLButtonElement>;
  @ViewChild('settingsMenu', { static: false, read: ElementRef }) settingsMenuRef: ElementRef<HTMLDivElement>;

  readonly moveTooltip = 'Move';

  showSettingsMenu = false;

  constructor(private _cdr: ChangeDetectorRef) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['show'] && !changes['show']?.currentValue) {
      this.hideSettings();
    }
  }

  toggleSettingsMenu(): void {
    if (!isTouchDevice) return;

    this.showSettingsMenu = true;
  }

  onMouseEnter(): void {
    if (!isTouchDevice) {
      this.showSettingsMenu = true;
    }
  }

  onMouseLeave(): void {
    if (!isTouchDevice) {
      this.hideSettings();
    }
  }

  toggleChangeDetection(): void {
    this._cdr.detectChanges();
  }

  hideSettings(): void {
    this.showSettingsMenu = false;
  }

  onAction(e: MouseEvent, actionType: TActionId, index: number): void {
    e.stopImmediatePropagation();

    if (index || isTouchDevice) this.hideSettings();

    this.actionTriggered.emit(actionType);
  }

  cancelDragging(e: MouseEvent): void {
    e.preventDefault();
    e.stopPropagation();
  }
}
