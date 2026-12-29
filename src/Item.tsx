import * as React from 'react';
import type { ListItemProps } from './interface';

function Item(props: ListItemProps) {
  const { style, itemKey, isHorizontal, children, onSizeChange } = props;

  const eleRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    let observer: ResizeObserver | null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        const sizeKey = isHorizontal ? 'offsetWidth' : 'offsetHeight';
        const size = eleRef.current![sizeKey];
        onSizeChange(itemKey, size);
      });
      eleRef.current && observer?.observe(eleRef.current);
    }
    return () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    };
  }, [eleRef, isHorizontal, itemKey, onSizeChange]);

  return React.cloneElement(children, {
    'data-key': itemKey,
    role: 'item',
    ref: eleRef,
    style: { ...style, ...children.props.style },
    className: children.props.className,
  });
}

export default React.memo(Item);
