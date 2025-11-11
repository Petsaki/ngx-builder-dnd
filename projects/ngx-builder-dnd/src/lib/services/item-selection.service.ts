import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * Tracks the currently selected item in the UI.
 * Provides observables and helpers for selecting, clearing, and retrieving selection.
 */
@Injectable()
export class ItemSelectionService {
  private _selectedItem$ = new BehaviorSubject<SelectedItem>(null);

  /** Observable emitting the currently selected item. */
  get selectedItem$(): Observable<SelectedItem> {
    return this._selectedItem$.asObservable();
  }

  /**
   * Selects an item by ID and optionally stores its DOM element.
   * @param itemId - The unique ID of the item to select.
   * @param element - Optional HTMLElement representing the selected item.
   */
  selectItem(itemId: string, element?: HTMLElement): void {
    this._selectedItem$.next({ itemId, element });
  }

  /** Clears the current selection. */
  clearSelection(): void {
    this._selectedItem$.next(null);
  }

  /** Returns the current selected item or null if none is selected. */
  getCurrentSelection(): SelectedItem | null {
    return this._selectedItem$.value;
  }
}

/** Represents a selected item with optional DOM element reference. */
export interface SelectedItem {
  /** Unique identifier of the selected item. */
  itemId: string;
  /** Optional HTMLElement of the selected item. */
  element?: HTMLElement;
}
