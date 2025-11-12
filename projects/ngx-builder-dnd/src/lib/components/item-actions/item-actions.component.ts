import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, TemplateRef, ViewChild } from '@angular/core';
import { ItemActionsAnimation } from '../../animations/item-actions.animation';
import { ItemAction } from '../../models/item-action.model';
import { ItemActionTemplateContext } from '../../template-guards/item-action-template.directive';
import { isTouchDevice } from '../../utils/device.utils';
import { NgxBooleanInput, ngxCoerceBooleanProperty } from '../../utils/boolean-property.util';

/**
 * Displays a set of action buttons for an item, such as edit, delete, or custom actions.
 *
 * Supports inline or floating display, optional drag handle, and touch-friendly settings menu.
 *
 * ### Example:
 * ```html
 * <ngx-item-actions
 *   [show]="true"
 *   [showDragHandle]="true"
 *   [showSettingsButton]="false">
 * </ngx-item-actions>
 * ```
 */
@Component({
  selector: 'ngx-item-actions',
  templateUrl: './item-actions.component.html',
  styleUrls: ['./item-actions.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [ItemActionsAnimation],
})
export class ItemActionsComponent<TActionId extends string> implements OnChanges {
  private _show = false;

  /** Whether the action buttons are visible. */
  @Input()
  get show(): boolean {
    return this._show;
  }

  set show(value: NgxBooleanInput) {
    this._show = ngxCoerceBooleanProperty(value);
  }

  private _inlineActionsInput = false;

  /** Whether actions are displayed inline. */
  @Input()
  get inlineActionsInput(): boolean {
    return this._inlineActionsInput;
  }

  set inlineActionsInput(value: NgxBooleanInput) {
    this._inlineActionsInput = ngxCoerceBooleanProperty(value);
  }

  private _showDragHandle = true;

  /** Whether to show the drag handle. */
  @Input()
  get showDragHandle(): boolean {
    return this._showDragHandle;
  }

  set showDragHandle(value: NgxBooleanInput) {
    this._showDragHandle = ngxCoerceBooleanProperty(value);
  }

  private _showSettingsButton = true;

  /** Whether to show the settings button. */
  @Input()
  get showSettingsButton(): boolean {
    return this._showSettingsButton;
  }

  set showSettingsButton(value: NgxBooleanInput) {
    this._showSettingsButton = ngxCoerceBooleanProperty(value);
  }

  /** Array of item actions to display inside settings menu. */
  @Input() actionButtons: ItemAction<TActionId>[];
  /** Template for custom drag button. */
  @Input() dragButtonTemplate?: TemplateRef<any>;
  /** Template for custom settings button. */
  @Input() settingsButtonTemplate?: TemplateRef<any>;
  /** Template for custom action buttons inside settings menu. */
  @Input() actionButtonTemplate?: TemplateRef<ItemActionTemplateContext<TActionId>>;

  /** Emits the id of the action triggered by the user. */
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
