import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[ngx-item-action-button]',
  templateUrl: './item-action-button.component.html',
  styleUrls: ['./item-action-button.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemActionButtonComponent {
  @Input() iconName!: string;

  constructor() {}
}
