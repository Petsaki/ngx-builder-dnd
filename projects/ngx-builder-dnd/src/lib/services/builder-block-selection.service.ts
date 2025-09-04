import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable()
export class BuilderBlockSelectionService {
  private _selectedItem$ = new BehaviorSubject<SelectedItem>(null);

  get selectedItem$(): Observable<SelectedItem> {
    return this._selectedItem$.asObservable();
  }

  selectItem(itemId: string, element?: HTMLElement): void {
    this._selectedItem$.next({ itemId, element });
  }

  clearSelection(): void {
    this._selectedItem$.next(null);
  }

  getCurrentSelection(): SelectedItem | null {
    return this._selectedItem$.value;
  }
}

export interface SelectedItem {
  itemId: string;
  element?: HTMLElement;
}
