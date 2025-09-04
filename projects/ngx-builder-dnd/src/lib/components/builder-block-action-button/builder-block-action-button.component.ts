import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[ngx-builder-block-action-button]',
  templateUrl: './builder-block-action-button.component.html',
  styleUrls: ['./builder-block-action-button.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuilderBlockActionButtonComponent {
  @Input() iconName!: string;

  constructor() {}
}
