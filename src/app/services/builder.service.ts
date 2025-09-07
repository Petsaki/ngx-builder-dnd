import { Injectable } from '@angular/core';
import { find, remove } from '../../../projects/ngx-builder-dnd/src/lib/utils/builder-blocks.util';
import { BuilderBlockSelectionService } from '../../../projects/ngx-builder-dnd/src/lib/services/builder-block-selection.service';
import { take } from 'rxjs';

@Injectable()
export class BuilderService {
  // list: any[] = [
  //   {
  //     id: 10000,
  //     children: [
  //       {
  //         id: 20000,
  //         name: 'sub-structure',
  //         previewIcon: '',
  //         children: [],
  //       },
  //     ],
  //     name: 'structure',
  //     previewIcon: 'delete',
  //   },
  // ];

  list: any[] = [];

  constructor(private _builderBlockSelectionService: BuilderBlockSelectionService) {}

  removeBlock(id: any): void {
    const newList = remove(this.list, id);

    this.list.length = 0;

    this.list.push(...newList);

    this._builderBlockSelectionService.selectedItem$.pipe(take(1)).subscribe((selectedItem) => {
      if (!selectedItem) return;

      const selectedItemExists = find(this.list, selectedItem.itemId);

      if (!selectedItemExists) this._builderBlockSelectionService.clearSelection();
    });
  }
}
