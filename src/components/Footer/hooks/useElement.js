import { useEffect, useRef, useState } from 'react';

export const useElement = () => {
  const elementRef = useRef();

  const [element, setElement] = useState();

  useEffect(() => {
    const currentElement = elementRef?.current;
    if (currentElement) {
      setElement(currentElement);
    }
  }, []);

  return { elementRef, element };
};
