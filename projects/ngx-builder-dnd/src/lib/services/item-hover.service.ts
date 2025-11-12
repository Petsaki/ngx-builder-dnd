import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * Tracks the currently hovered item in the UI.
 * Provides observables and accessors for hovered element state.
 */
@Injectable()
export class ItemHoverService {
  /** Attribute name used for marking hovered items in the DOM. */
  readonly ITEM_HOVER_ATTR = 'data-ngx-item-hover';
  private _hoveredItem$ = new BehaviorSubject<HTMLElement | null>(null);
  /** Reference to the last hovered HTMLElement. */
  private _hoveredElement: HTMLElement | null = null;

  /** Updates the currently hovered item element. */
  setHoveredItem(itemElement: HTMLElement | null): void {
    this._hoveredItem$.next(itemElement);
  }

  /** Observable emitting the currently hovered item element. */
  get hovered$(): Observable<HTMLElement | null> {
    return this._hoveredItem$.asObservable();
  }

  /** Sets the last hovered HTMLElement reference. */
  set hoveredElement(element: HTMLElement | null) {
    this._hoveredElement = element;
  }

  /** Returns the last hovered HTMLElement reference. */
  get hoveredElement(): HTMLElement | null {
    return this._hoveredElement;
  }
}
