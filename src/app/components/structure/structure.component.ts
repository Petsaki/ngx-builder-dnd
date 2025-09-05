import { ChangeDetectionStrategy, Component, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { EmailDropItem } from '../../app.component';

@Component({
  selector: 'app-structure',
  templateUrl: './structure.component.html',
  styleUrls: ['./structure.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StructureComponent implements OnInit {
  @Input() structure!: any;

  @ViewChild('dropIndicatorContainer', { read: ViewContainerRef, static: true }) dropIndicatorContainerRef: ViewContainerRef;

  allowedBlocksForStructure: EmailDropItem[] = [EmailDropItem.Structure];

  constructor() {}

  ngOnInit() {}

  blockTrackBy(index: number, item: any): string {
    return item.id;
  }
}
