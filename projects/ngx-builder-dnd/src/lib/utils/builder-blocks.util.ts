import { TreeItem } from '../models/tree-state.model';

export const parentDropZone = '__root__';

export const remove = (data: TreeItem[], id: string): TreeItem[] => {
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

export const insertBefore = (data: TreeItem[], targetId: string, newItem: TreeItem): TreeItem[] => {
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

export const insertAfter = (data: TreeItem[], targetId: string, newItem: TreeItem): TreeItem[] => {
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

export const insertChild = (data: TreeItem[], targetId: string, newItem: TreeItem): TreeItem[] => {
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

export const find = (data: TreeItem[], itemId: string): TreeItem | undefined => {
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

export const getPathToItem = ({ current, targetId, parentIds = [] }: { current: TreeItem[]; targetId: string; parentIds?: string[] }): string[] | undefined => {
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

export const hasChildren = (item: TreeItem): boolean => {
  return Array.isArray(item.children) && item.children.length > 0;
};
