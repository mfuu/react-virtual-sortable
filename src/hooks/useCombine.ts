import * as React from 'react';

function useCombine<T extends Record<string, any>>(
  states: T,
  onChange: (key: keyof T, value: T[keyof T]) => void
) {
  const previous = React.useRef<Partial<T>>({ ...states });

  React.useEffect(() => {
    Object.keys(states).forEach((key) => {
      const k = key as keyof T;
      const val = states[k];
      if (val !== void 0 && val !== previous.current[k]) {
        onChange(k, val);
        previous.current[k] = val;
      }
    });
  }, Object.values(states));
}

export default useCombine;
