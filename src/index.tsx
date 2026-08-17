import * as React from 'react';
import Sortable from 'sortable-dnd';
import {
  CoreService,
  debounce,
  getDataKey,
  isEqual,
  type DragEvent,
  type DropEvent,
  type Range,
  type ScrollEvent,
} from './core';
import useCombine from './hooks/useCombine';
import useEvent from './hooks/useEvent';
import type { EventType, KeyValueType, VirtualListHandle, VirtualListProps } from './interface';
import Item from './Item';

function VirtualList<T>(props: VirtualListProps<T>, ref: React.ForwardedRef<VirtualListHandle>) {
  const {
    children,

    dataKey = '',
    dataSource = [],
    tableMode = false,

    wrapTag = 'div',
    rootTag = 'div',

    style = {},
    className = '',
    wrapStyle = {},
    wrapClass = '',

    size = undefined,
    keeps = 30,
    buffer = undefined,
    scroller = undefined,
    direction = 'vertical',
    debounceTime = 0,
    throttleTime = 0,

    delay = 0,
    group = '',
    handle = '',
    lockAxis = undefined,
    disabled = false,
    sortable = true,
    draggable = '[role="item"]',
    animation = 150,
    autoScroll = true,
    scrollSpeed = { x: 10, y: 10 },
    ghostClass = '',
    ghostStyle = undefined,
    chosenClass = '',
    placeholderClass = '',
    appendToBody = false,
    scrollThreshold = 55,
    delayOnTouchOnly = false,
    dropOnAnimationEnd = true,
  } = props;

  const [range, setRange] = React.useState<Range>({
    start: 0,
    end: keeps - 1,
    front: 0,
    behind: 0,
  });

  const dragging = React.useRef<KeyValueType>('');
  const rootElRef = React.useRef<HTMLElement>();
  const wrapElRef = React.useRef<HTMLElement>();

  const isHorizontal = React.useMemo(() => direction !== 'vertical', [direction]);

  /**
   * git item size by data-key
   */
  const getSize = (key: KeyValueType) => {
    return core.current!.virtual.getSize(key);
  };

  /**
   * Get the current scroll height
   */
  const getOffset = () => {
    return core.current!.virtual.getOffset();
  };

  /**
   * Get client viewport size
   */
  const getClientSize = () => {
    return core.current!.virtual.getClientSize();
  };

  /**
   * Get all scroll size
   */
  const getScrollSize = () => {
    return core.current!.virtual.getScrollSize();
  };

  /**
   * Scroll to the specified offset
   */
  const scrollToOffset = (offset: number) => {
    core.current!.virtual.scrollToOffset(offset);
  };

  /**
   * Scroll to the specified index position
   */
  const scrollToIndex = (index: number, align?: 'top' | 'bottom' | 'auto') => {
    core.current!.virtual.scrollToIndex(index, align);
  };

  /**
   * Scroll to the specified data-key position
   */
  const scrollToKey = (key: KeyValueType, align?: 'top' | 'bottom' | 'auto') => {
    const index = uniqueKeys.current.indexOf(key);
    if (index > -1) {
      core.current!.virtual.scrollToIndex(index, align);
    }
  };

  /**
   * Scroll to top of list
   */
  const scrollToTop = () => {
    scrollToOffset(0);
  };

  /**
   * Scroll to bottom of list
   */
  const scrollToBottom = () => {
    core.current!.virtual.scrollToBottom();
  };

  React.useImperativeHandle(ref, () => ({
    getSize,
    getOffset,
    getClientSize,
    getScrollSize,
    scrollToTop,
    scrollToKey,
    scrollToIndex,
    scrollToOffset,
    scrollToBottom,
  }));

  // ========================================== data source ==========================================
  const uniqueKeys = React.useRef<KeyValueType[]>([]);
  const lastListLength = React.useRef<number>(0);
  const listLengthWhenTopLoading = React.useRef<number>(0);

  React.useEffect(() => {
    updateUniqueKeys();
    detectRangeChange(lastListLength.current, dataSource.length);

    // if auto scroll to the last offset
    if (listLengthWhenTopLoading.current && props.keepOffset) {
      const index = dataSource.length - listLengthWhenTopLoading.current;
      if (index > 0) {
        core.current?.virtual.scrollToIndex(index);
      }
      listLengthWhenTopLoading.current = 0;
    }

    lastListLength.current = dataSource.length;
  }, [dataSource]);

  React.useEffect(() => {
    initVirtualSortable();

    return () => {
      core.current!.destroy();
    };
  }, []);

  const getItemKey = useEvent((item: T) => {
    if (typeof dataKey === 'function') {
      return dataKey(item);
    }

    return getDataKey(item, dataKey);
  });

  const updateUniqueKeys = () => {
    const len = dataSource.length;
    const keys = new Array(len);

    for (let i = 0; i < len; i++) {
      keys[i] = getItemKey(dataSource[i]);
    }

    uniqueKeys.current = keys;
    core.current?.option('uniqueKeys', uniqueKeys.current);
  };

  const detectRangeChange = (oldListLength: number, newListLength: number) => {
    if (oldListLength === newListLength) {
      return;
    }

    let newRange = { ...range };
    if (
      oldListLength > keeps &&
      newListLength > oldListLength &&
      newRange.end === oldListLength - 1 &&
      core.current?.virtual.isReachedBottom()
    ) {
      newRange.start++;
    }

    core.current?.virtual.updateRange(newRange);
  };

  const dispatchEvent = useEvent(
    <K extends EventType>(name: K, ...args: Parameters<NonNullable<VirtualListProps<T>[K]>>) => {
      const handler = props[name];
      handler && (handler as any)(...args);
    }
  );

  // ========================================== virtual sortable ==========================================
  const core = React.useRef<CoreService<KeyValueType>>();

  const combinedAttrs = {
    // virtual attrs
    size,
    keeps,
    buffer,
    scroller,
    direction,
    debounceTime,
    throttleTime,
    // sortable attrs
    delay,
    group,
    handle,
    lockAxis,
    disabled,
    sortable,
    draggable,
    animation,
    autoScroll,
    ghostClass,
    ghostStyle: ghostStyle as Partial<CSSStyleDeclaration>,
    chosenClass,
    scrollSpeed,
    appendToBody,
    scrollThreshold,
    delayOnTouchOnly,
    placeholderClass,
    dropOnAnimationEnd,
  };

  const initVirtualSortable = () => {
    core.current = new CoreService<KeyValueType>(rootElRef.current as HTMLElement, {
      ...combinedAttrs,
      wrapper: wrapElRef.current!,
      scroller: scroller || rootElRef.current!,
      uniqueKeys: uniqueKeys.current,
      ghostContainer: wrapElRef.current!,
      onDrag,
      onDrop,
      onScroll,
      onUpdate,
    });
  };

  useCombine(combinedAttrs, (key, val) => {
    core.current?.option(key, val);
  });

  const handleToTop = debounce(() => {
    listLengthWhenTopLoading.current = dataSource.length;
    dispatchEvent('onTop');
  }, 50);

  const handleToBottom = debounce(() => {
    dispatchEvent('onBottom');
  }, 50);

  const onScroll = useEvent((event: ScrollEvent) => {
    dispatchEvent('onScroll', event);

    listLengthWhenTopLoading.current = 0;
    if (event.top) {
      handleToTop();
    } else if (event.bottom) {
      handleToBottom();
    }
  });

  const onUpdate = useEvent((range: Range, changed: boolean) => {
    setRange(range);

    changed && dispatchEvent('onRangeChange', range);
  });

  const onSizeChange = useEvent((key: KeyValueType, size: number) => {
    // ignore changes for dragging element
    if (isEqual(key, dragging) || !core.current) {
      return;
    }

    const sizes = core.current.virtual.sizes.size;
    core.current?.virtual.updateItemSize(key, size);

    if (sizes === keeps - 1 && dataSource.length > keeps) {
      core.current?.virtual.updateRange(range);
    }
  });

  const onDrag = useEvent((event: DragEvent<KeyValueType>) => {
    const { key, index } = event;
    const item = dataSource[index];

    dragging.current = key;
    Sortable.store.draggingItem = item;

    dispatchEvent('onDrag', { ...event, item });
  });

  const onDrop = useEvent((event: DropEvent<KeyValueType>) => {
    const item = Sortable.store.draggingItem;
    const { oldIndex, newIndex } = event;

    const oldList = [...dataSource];
    const newList = [...dataSource];

    if (oldIndex === -1) {
      newList.splice(newIndex, 0, item);
    } else if (newIndex === -1) {
      newList.splice(oldIndex, 1);
    } else {
      newList.splice(oldIndex, 1);
      newList.splice(newIndex, 0, item);
    }

    dragging.current = '';

    dispatchEvent('onDrop', { ...event, item, list: newList, oldList });
  });

  // ========================================== layout ==========================================
  const { rootElTag, wrapElTag } = React.useMemo(() => {
    const rootElTag = tableMode ? 'table' : rootTag;
    const wrapElTag = tableMode ? 'tbody' : wrapTag;

    return {
      rootElTag,
      wrapElTag,
    };
  }, [rootTag, wrapTag, tableMode]);

  const { rootElStyle, wrapElStyle } = React.useMemo(() => {
    const { front, behind } = range;

    const padding = isHorizontal ? `0px ${behind}px 0px ${front}px` : `${front}px 0px ${behind}px`;
    const overflow = isHorizontal ? 'auto hidden' : 'hidden auto';

    const rootElStyle: React.CSSProperties = {
      ...style,
      overflow: tableMode || scroller ? '' : overflow,
    };
    const wrapElStyle: React.CSSProperties = {
      ...wrapStyle,
      padding: tableMode ? '' : padding,
    };

    return {
      rootElStyle,
      wrapElStyle,
    };
  }, [range, style, wrapStyle, scroller, tableMode, isHorizontal]);

  const renderSpacer = (offset: number, key: string) => {
    if (tableMode) {
      const offsetKey = direction === 'vertical' ? 'height' : 'width';
      const style = { padding: 0, border: 0, [offsetKey]: `${offset}px` };
      return (
        <tr key={key}>
          <td style={style}></td>
        </tr>
      );
    }

    return null;
  };

  const renderItems = React.useMemo(() => {
    const renders: any[] = [];

    renders.push(renderSpacer(range.front, 'front'));

    for (let i = range.start; i <= range.end; i++) {
      const item = dataSource[i];
      if (!item) continue;

      const itemKey = getItemKey(item);

      renders.push(
        <Item
          key={itemKey}
          itemKey={itemKey}
          dragging={dragging.current}
          isHorizontal={isHorizontal}
          onSizeChange={onSizeChange}>
          {typeof children === 'function' ? children(item, i, itemKey) : children}
        </Item>
      );
    }

    renders.push(renderSpacer(range.behind, 'behind'));

    return renders;
  }, [dataSource, range, direction, children, getItemKey, onSizeChange]);

  return React.createElement(
    rootElTag,
    {
      ref: rootElRef,
      style: rootElStyle,
      className,
    },
    props.header,
    React.createElement(
      wrapElTag,
      {
        ref: wrapElRef,
        style: wrapElStyle,
        className: wrapClass,
      },
      ...renderItems
    ),
    props.footer
  );
}

export default React.forwardRef(VirtualList) as <T>(
  props: VirtualListProps<T> & { ref?: React.ForwardedRef<VirtualListHandle> }
) => ReturnType<typeof VirtualList>;

export type { Range, DragEvent, DropEvent, ScrollEvent, VirtualListHandle };
