import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/**
 * Provides a lightweight visual
 * **preview representation** of a draggable element.
 *
 * ## Example:
 * ```html
 * <ngx-drag-preview [imageUrl]="imageUrl"></ngx-drag-preview>
 * ```
 */
@Component({
  selector: 'ngx-drag-preview',
  templateUrl: './drag-preview.component.html',
  styleUrls: ['./drag-preview.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragPreviewComponent {
  /** The url of the image to display inside the preview. */
  @Input() imageUrl!: string;

  constructor() {}
}
