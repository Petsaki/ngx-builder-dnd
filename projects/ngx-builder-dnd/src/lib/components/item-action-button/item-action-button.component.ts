import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/**
 * Represents a button used for triggering actions on an item.
 *
 * Displays an icon corresponding to the provided `iconName` input.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[ngx-item-action-button]',
  templateUrl: './item-action-button.component.html',
  styleUrls: ['./item-action-button.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemActionButtonComponent {
  /** Name of the icon displayed on the button. */
  @Input() iconName!: string;

  constructor() {}
}
