import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { EmailDropItem } from '../../app.component';

@Component({
  selector: 'app-sub-structure',
  templateUrl: './sub-structure.component.html',
  styleUrls: ['./sub-structure.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubStructureComponent implements OnInit {
  @Input() subStructure!: any;
  allowedBlocksForSubStructure: EmailDropItem[] = [EmailDropItem.Content];

  constructor() {}

  ngOnInit() {}

  blockTrackBy(index: number, item: any): string {
    return item.id;
  }
}
