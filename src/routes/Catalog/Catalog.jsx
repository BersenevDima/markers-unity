import React, { useEffect } from 'react';
import { HTTP_PREFIX } from '@/shared';

export const Catalog = () => {
  useEffect(() => {
    fetch(`${HTTP_PREFIX}/api/hello_world`);
  }, []);
  return <>Catalog</>;
};
