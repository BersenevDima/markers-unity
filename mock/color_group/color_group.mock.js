import { defineMock } from 'vite-plugin-mock-dev-server';

const MOCKS = [
  {
    url: '/api/color_group',
    body: () => ({
      colorGroups: [
        {
          id: 1,
          abbreviation: 'BV',
          title: 'Blue Violet',
        },
      ],
    }),
  },
];

export default defineMock(MOCKS);
