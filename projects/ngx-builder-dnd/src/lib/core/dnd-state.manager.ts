import { BehaviorSubject, distinctUntilChanged } from 'rxjs';
import { DragState } from '../models';
import { type Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';

/**
 * Manages the drag-and-drop state, including the drop target, instructions, and closest edge.
 *
 * Provides observables to track the current state and methods to update it.
 *
 * Also includes a `destroy` method for cleanup.
 */
export class DndStateManager {
  private _dropTarget$ = new BehaviorSubject<DragState>('idle');
  private _instruction$ = new BehaviorSubject<Instruction | null>(null);
  private _closestEdge$ = new BehaviorSubject<Edge | null>(null);

  /** Observable for the current drop state. */
  readonly dropTarget$ = this._dropTarget$.pipe(distinctUntilChanged());

  /** Observable for the current instruction state while dragging. */
  readonly instruction$ = this._instruction$.pipe(
    distinctUntilChanged((prev, curr) => {
      if (prev === curr) return true;
      if (!prev || !curr) return false;

      return prev.operation === curr.operation && prev.blocked === curr.blocked && prev.axis === curr.axis;
    }),
  );

  /** Observable for the closest edge being hovered. */
  readonly closestEdge$ = this._closestEdge$.pipe(distinctUntilChanged());

  /** Returns the current drop state. */
  get dropTarget(): DragState {
    return this._dropTarget$.value;
  }

  /** Returns the current instruction state while dragging. */
  get instruction(): Instruction | null {
    return this._instruction$.value;
  }

  /** Returns the closest edge being hovered. */
  get closestEdge(): Edge | null {
    return this._closestEdge$.value;
  }

  /** Updates the instruction state */
  updateInstruction(instruction: Instruction | null): void {
    this._instruction$.next(instruction);
  }

  /** Updates the drop state. */
  updateDropTarget(state: DragState): void {
    this._dropTarget$.next(state);
  }

  /** Updates the edge state. */
  updateClosestEdge(edge: Edge | null): void {
    this._closestEdge$.next(edge);
  }

  /** Cleans up and completes all observables. */
  destroy(): void {
    this._dropTarget$.complete();
    this._instruction$.complete();
    this._closestEdge$.complete();
  }
}
