import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'ngx-drag-preview',
  templateUrl: './drag-preview.component.html',
  styleUrls: ['./drag-preview.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragItemPreviewComponent {
  @Input() icon!: string;

  constructor() {}
}
