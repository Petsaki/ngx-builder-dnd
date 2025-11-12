import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { find, hasChildren, insertAfter, insertBefore, insertChild, remove } from '../utils/tree.utils';
import { TreeAction, TreeItem, TreeState } from '../models/tree-state.model';
import type { Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';

/**
 * Manages the state of a tree structure.
 * Provides observables and methods to apply actions, instructions, and updates to tree items.
 */
@Injectable()
export class TreeStateService {
  private _tree$ = new BehaviorSubject<TreeState>({
    data: [],
    lastAction: null,
  });

  /** Emitting the current tree state. */
  get tree$(): Observable<TreeState> {
    return this._tree$.asObservable();
  }

  /** Returns the current tree state synchronously. */
  get tree(): TreeState {
    return this._tree$.getValue();
  }

  /** Replaces the current tree data with a new list of items. */
  setList(list: TreeItem[]): void {
    this._tree$.next({ data: list, lastAction: null });
  }

  constructor() {}

  /**
   * Applies a TreeAction to the current tree state and updates the tree data.
   * @param currentState - The current tree state.
   * @param treeAction - The action to apply.
   */
  updateTreeState(currentState: TreeState, treeAction: TreeAction): void {
    const newData = this.applyTreeAction(currentState.data, treeAction);

    if (newData !== currentState.data) {
      currentState.data.length = 0;
      currentState.data.push(...newData);
    }

    this._tree$.next({
      data: currentState.data,
      lastAction: treeAction,
    });
  }

  /**
   * Applies a specific action to a set of tree items.
   * @param treeItems - Current tree items.
   * @param treeAction - Action to apply.
   * @returns Updated tree items after applying the action.
   */
  protected applyTreeAction(treeItems: TreeItem[], treeAction: TreeAction): TreeItem[] {
    if (treeAction.type === 'add') {
      const newItem = treeAction.item;
      const { instruction } = treeAction;

      if (!newItem) {
        console.warn('Add action missing item');

        return treeItems;
      }

      if (!treeItems.length) {
        return [newItem];
      }

      return this.applyInstruction(treeItems, instruction, treeAction.targetId, newItem);
    }

    const targetItem = find(treeItems, treeAction.itemId);

    if (!targetItem) return treeItems;

    if (treeAction.type === 'instruction') {
      const { instruction } = treeAction;

      if (treeAction.itemId === treeAction.targetId || instruction.blocked) return treeItems;

      const updatedTree = remove(treeItems, treeAction.itemId);

      return this.applyInstruction(updatedTree, instruction, treeAction.targetId, targetItem);
    }

    const toggleItemState = (node: TreeItem): TreeItem => {
      if (!hasChildren(node)) return node;
      if (node.id === treeAction.itemId) return { ...node };

      return { ...node, children: node.children.map(toggleItemState) };
    };

    if (treeAction.type === 'toggle') return treeItems.map(toggleItemState);

    if (treeAction.type === 'modal-move') {
      let updatedTree = remove(treeItems, targetItem.id);
      const siblingItems = this.findSiblingItems(updatedTree, treeAction.targetId);

      if (siblingItems.length === 0) {
        updatedTree = treeAction.targetId === '' ? [targetItem] : insertChild(updatedTree, treeAction.targetId, targetItem);
      } else if (treeAction.index === siblingItems.length) {
        updatedTree = insertAfter(updatedTree, siblingItems[siblingItems.length - 1].id, targetItem);
      } else {
        updatedTree = insertBefore(updatedTree, siblingItems[treeAction.index].id, targetItem);
      }

      return updatedTree;
    }

    return treeItems;
  }

  /**
   * Applies an instruction to the tree for a given target and item.
   * @param tree - The current tree items.
   * @param instruction - The instruction describing the operation.
   * @param targetId - ID of the target item.
   * @param item - The item being moved or added.
   * @returns Updated tree after applying the instruction.
   */
  private applyInstruction(tree: TreeItem[], instruction: Instruction, targetId: string, item: TreeItem): TreeItem[] {
    switch (instruction.operation) {
      case 'reorder-before':
        return insertBefore(tree, targetId, item);
      case 'reorder-after':
        return insertAfter(tree, targetId, item);
      case 'combine':
        return insertChild(tree, targetId, item);
      default:
        console.warn('Unhandled instruction operation:', instruction);

        return tree;
    }
  }

  /**
   * Returns sibling items of a given parent in the tree.
   * @param treeItems - Current tree items.
   * @param parentId - ID of the parent node.
   */
  private findSiblingItems(treeItems: TreeItem[], parentId: string): TreeItem[] {
    if (parentId === '') return treeItems;
    const parentItem = find(treeItems, parentId);

    if (!parentItem) throw new Error('Invalid parent ID for tree operation.');

    return parentItem.children;
  }

  /** Dispatches a TreeAction to update the tree state. */
  dispatch(action: TreeAction): void {
    this.updateTreeState(this.tree, action);
  }

  /**
   * Returns all possible move targets for a given item, excluding the item itself.
   * @param itemId - ID of the item to find move targets for.
   */
  getMoveTargets = ({ itemId }: { itemId: string }): TreeItem[] => {
    const stack = [...this.tree.data];
    const targets: TreeItem[] = [];

    while (stack.length) {
      const node = stack.pop();

      if (!node || node.id === itemId) continue;

      targets.push(node);
      stack.push(...node.children);
    }

    return targets;
  };

  /**
   * Returns children of a given tree item.
   * @param itemId - ID of the parent item. Use empty string for root items.
   */
  getChildrenOfItem(itemId: string): TreeItem[] {
    if (itemId === '') {
      return this.tree.data;
    }

    const item = find(this.tree.data, itemId);

    if (!item) {
      throw Error("Builder's item does not exists.");
    }

    return item.children;
  }
}
