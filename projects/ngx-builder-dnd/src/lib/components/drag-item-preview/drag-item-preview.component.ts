import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'ngx-drag-item-preview',
  templateUrl: './drag-item-preview.component.html',
  styleUrls: ['./drag-item-preview.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragItemPreviewComponent {
  @Input() icon!: string;

  constructor() {}
}
