import { TreeItem } from '../models/tree-state.model';

export const parentDropZone = '__root__';

export const remove = <T extends TreeItem>(data: T[], id: string): T[] => {
  return data
    .filter((item) => item.id !== id)
    .map((item) => {
      if (hasChildren(item)) {
        return {
          ...item,
          children: remove(item.children, id),
        };
      }

      return item;
    });
};

export const insertBefore = <T extends TreeItem>(data: T[], targetId: string, newItem: T): T[] => {
  return data.flatMap((item) => {
    if (item.id === targetId) {
      return [newItem, item];
    }

    if (hasChildren(item)) {
      return {
        ...item,
        children: insertBefore(item.children, targetId, newItem),
      };
    }

    return item;
  });
};

export const insertAfter = <T extends TreeItem>(data: T[], targetId: string, newItem: T): T[] => {
  // If item dropped inside parent
  if (targetId === parentDropZone) return [...data, newItem];

  return data.flatMap((item) => {
    if (item.id === targetId) {
      return [item, newItem];
    }

    if (hasChildren(item)) {
      return {
        ...item,
        children: insertAfter(item.children, targetId, newItem),
      };
    }

    return item;
  });
};

export const insertChild = <T extends TreeItem>(data: T[], targetId: string, newItem: T): T[] => {
  return data.flatMap((item) => {
    if (item.id === targetId) {
      return {
        ...item,
        isOpen: true,
        children: [newItem, ...(item.children ?? [])],
      };
    }

    if (!hasChildren(item)) {
      return item;
    }

    return {
      ...item,
      children: insertChild(item.children, targetId, newItem),
    };
  });
};

export const find = <T extends TreeItem<any>>(data: T[], itemId: string): T | undefined => {
  for (const item of data) {
    if (item.id === itemId) {
      return item;
    }

    if (hasChildren(item)) {
      const found = find(item.children, itemId);

      if (found) return found;
    }
  }

  return undefined;
};

export const getPathToItem = <T extends TreeItem>({ current, targetId, parentIds = [] }: { current: T[]; targetId: string; parentIds?: string[] }): string[] | undefined => {
  for (const item of current) {
    if (item.id === targetId) {
      return parentIds;
    }

    if (hasChildren(item)) {
      const nested = getPathToItem({
        current: item.children,
        targetId,
        parentIds: [...parentIds, item.id],
      });

      if (nested) return nested;
    }
  }

  return undefined;
};

export const hasChildren = <T extends TreeItem>(item: T): boolean => {
  return Array.isArray(item.children) && item.children.length > 0;
};
