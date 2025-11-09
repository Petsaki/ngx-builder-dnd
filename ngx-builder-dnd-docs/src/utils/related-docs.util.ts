import { RelatedDocKey } from '../models/docs-keys.model';
import { RelatedDoc } from '../models/related-docs.model';

export const relatedDocs = new Map<RelatedDocKey, RelatedDoc>([
  // Directives
  [
    'Drop List Directive',
    {
      link: '../directives/drop-list',
      description: 'Makes an element a drop-list host.',
    },
  ],
  [
    'Drop Zone Directive',
    {
      link: '../directives/drop-zone',
      description: 'Marks an element as a drop zone for items.',
    },
  ],
  [
    'Drag Drop Zone Directive',
    {
      link: '../directives/drag-drop-zone',
      description: 'Enables combined drag and drop behavior on an element.',
    },
  ],
  [
    'Drop Indicator Directive',
    {
      link: '../directives/drop-indicator',
      description: 'Renders visual indicators for drop positions.',
    },
  ],
  [
    'Hover Indicator Directive',
    {
      link: '../directives/hover-indicator',
      description: 'Shows a visual indicator while hovering during drag.',
    },
  ],
  [
    'Abstract Item Actions Directive',
    {
      link: '../directives/abstract-item-actions',
      description: 'Provides base functionality for item actions.',
    },
  ],
  [
    'Action Menu Directive',
    {
      link: '../directives/action-menu',
      description: 'Attaches an action menu to an item.',
    },
  ],

  // Components
  [
    'Drag List Component',
    {
      link: '../components/drag-list',
      description: 'Renders a draggable list container.',
    },
  ],
  [
    'Drag Source Component',
    {
      link: '../components/drag-source',
      description: 'Represents a single draggable item.',
    },
  ],
  [
    'Drag Source List Component',
    {
      link: '../components/drag-source-list',
      description: 'Renders and manages multiple drag sources.',
    },
  ],
  [
    'Drag Preview Component',
    {
      link: '../components/drag-preview',
      description: 'Renders a preview of the dragged item.',
    },
  ],
  [
    'Drop Indicator Component',
    {
      link: '../components/drop-indicator',
      description: 'Displays indicators for possible drop targets.',
    },
  ],
  [
    'Item Actions Component',
    {
      link: '../components/item-actions',
      description: 'Displays contextual item actions such as edit, clone, or delete.',
    },
  ],

  // Services
  [
    'Tree State Service',
    {
      link: '../services/tree-state',
      description: 'Manages the builder tree state and updates.',
    },
  ],
  [
    'Item Hover Service',
    {
      link: '../services/item-hover',
      description: 'Manages hover state and events for draggable items.',
    },
  ],
  [
    'Item Selection Service',
    {
      link: '../services/item-selection',
      description: 'Manages item selection and multi-select behavior.',
    },
  ],

  // Core
  [
    'Base Drop Zone',
    {
      link: '../core/base-drop-zone',
      description: 'Provides shared logic for drop-zone implementations.',
    },
  ],
  [
    'Drop Zone',
    {
      link: '../core/drop-zone',
      description: 'Implements core drop-zone behavior.',
    },
  ],
  [
    'Drag Drop Zone',
    {
      link: '../core/drag-drop-zone',
      description: 'Combines drag and drop logic into a unified zone.',
    },
  ],

  // Models
  [
    'Tree State Model',
    {
      link: '../models/tree-state',
      description: 'Defines the structure of the builder tree state.',
    },
  ],
  [
    'Drag Source Model',
    {
      link: '../models/drag-source',
      description: 'Describes the data of a drag source.',
    },
  ],
  [
    'DnD Item Model',
    {
      link: '../models/dnd-item',
      description: 'Represents an item in the drag-and-drop system.',
    },
  ],
  [
    'Drop Indicator Model',
    {
      link: '../models/drop-indicator',
      description: 'Defines how and where drop indicators are displayed.',
    },
  ],
  [
    'Drop Operations Model',
    {
      link: '../models/drop-operations',
      description: 'Describes available drop operations and results.',
    },
  ],
  [
    'Item Action Model',
    {
      link: '../models/item-action',
      description: 'Represents configuration and metadata for item actions.',
    },
  ],
  [
    'Preview Component Model',
    {
      link: '../models/preview-component',
      description: 'Defines data for rendering the drag-preview component.',
    },
  ],

  // Utils
  [
    'Tree Utils',
    {
      link: '../utils/tree',
      description: 'Provides helper functions for tree operations.',
    },
  ],

  // Template guards
  [
    'Drag Source Template Directive',
    {
      link: '../template-guards/drag-source',
      description: 'Projects custom templates for drag sources.',
    },
  ],
  [
    'Drop List Template Directive',
    {
      link: '../template-guards/drop-list',
      description: 'Projects custom templates for drop lists.',
    },
  ],
  [
    'Item Action Template Directive',
    {
      link: '../template-guards/item-action',
      description: 'Projects custom templates for item actions.',
    },
  ],
]);
