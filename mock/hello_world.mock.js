import { defineMock } from 'vite-plugin-mock-dev-server';

const HELLO_WORLD_MOCKS = [
  {
    url: '/api/hello_world',
    body: () => ({
      success: true,
      value: 'hello, world!',
    }),
  },
];

export default defineMock(HELLO_WORLD_MOCKS);
