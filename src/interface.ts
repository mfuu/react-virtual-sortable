import * as React from 'react';
import type { EventType, Group, ScrollSpeed, SortableEvent } from 'sortable-dnd';
import type { KeyPath, Range, ScrollEvent } from './core';

export type KeyValueType = any;

export type DataKey<T> = KeyPath<T> | ((item: T) => KeyValueType);

export type CallbackEvent =
  | 'onTop'
  | 'onBottom'
  | 'onScroll'
  | 'onDrag'
  | 'onDrop'
  | 'onRangeChange';

export type RenderFunc<T> = (item: T, index: number, key: KeyValueType) => React.ReactElement;

export interface DragEvent<T> {
  key: KeyValueType;
  index: number;
  item: T;
  event: SortableEvent;
}

export interface DropEvent<T> {
  key: KeyValueType;
  list: T[];
  item: T;
  oldList: T[];
  event: SortableEvent;
  changed: boolean;
  oldIndex: number;
  newIndex: number;
}

export interface VirtualListProps<T> {
  children: React.ReactElement | RenderFunc<T>;

  dataKey: DataKey<T>;
  dataSource: T[];

  size?: number;
  keeps?: number;
  buffer?: number;
  group?: Group | string;
  handle?: string | ((event: EventType) => boolean);
  lockAxis?: 'x' | 'y';
  scroller?: HTMLElement | Document;
  direction?: 'vertical' | 'horizontal';
  tableMode?: boolean;
  draggable?: string;
  debounceTime?: number;
  throttleTime?: number;

  delay?: number;
  disabled?: boolean;
  sortable?: boolean;
  animation?: number;
  keepOffset?: boolean;
  autoScroll?: boolean;
  scrollSpeed?: ScrollSpeed;
  appendToBody?: boolean;
  scrollThreshold?: number;
  delayOnTouchOnly?: boolean;
  dropOnAnimationEnd?: boolean;

  rootTag?: string;
  style?: React.CSSProperties;
  className?: string;
  wrapTag?: string;
  wrapStyle?: React.CSSProperties;
  wrapClass?: string;

  ghostStyle?: React.CSSProperties;
  ghostClass?: string;
  chosenClass?: string;
  placeholderClass?: string;

  header?: React.ReactNode;
  footer?: React.ReactNode;

  onTop?: () => void;
  onBottom?: () => void;
  onScroll?: (event: ScrollEvent) => void;
  onDrag?: (event: DragEvent<T>) => void;
  onDrop?: (event: DropEvent<T>) => void;
  onRangeChange?: (range: Range) => void;
}

export interface VirtualListHandle {
  /** Get the size of the current item by unique key value. */
  getSize: (key: KeyValueType) => number;
  /** Get the current scroll offset. */
  getOffset: () => number;
  /** Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`). */
  getClientSize: () => number;
  /** Get all scroll size (`scrollHeight` or `scrollWidth`). */
  getScrollSize: () => number;
  /** Scroll to the top of the list. */
  scrollToTop: () => void;
  /** Scroll to the bottom of the list. */
  scrollToBottom: () => void;
  /** Scroll to the specified `dataKey` position. */
  scrollToKey: (key: KeyValueType, align?: 'top' | 'bottom' | 'auto') => void;
  /** Scroll to the specified `index` position. */
  scrollToIndex: (index: number, align?: 'top' | 'bottom' | 'auto') => void;
  /** Scroll to the specified offset. */
  scrollToOffset: (offset: number) => void;
}

export interface ListItemProps {
  style?: React.CSSProperties;
  itemKey: KeyValueType;
  isHorizontal: boolean;
  children: React.ReactElement;
  onSizeChange: (key: KeyValueType, size: number) => void;
}
