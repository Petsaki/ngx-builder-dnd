import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { EmailDropItem } from '../../app.component';

@Component({
  selector: 'app-block',
  templateUrl: './block.component.html',
  styleUrls: ['./block.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlockComponent {
  @Input() block!: any;
  allowedBlocks: EmailDropItem[] = [EmailDropItem.Structure];

  constructor() {}
}
