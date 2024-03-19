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
          cover: {
            id: 1,
            fileName: 'blue violet',
            filePath: 'mock/color_group/BV.png',
          },
        },
        {
          id: 2,
          abbreviation: 'V',
          title: 'Violet',
          cover: {
            id: 2,
            fileName: 'violet',
            filePath: 'mock/color_group/V.png',
          },
        },
        {
          id: 3,
          abbreviation: 'RV',
          title: 'Red Violet',
          cover: {
            id: 3,
            fileName: 'red violet',
            filePath: 'mock/color_group/RV.png',
          },
        },
        {
          id: 4,
          abbreviation: 'R',
          title: 'Red',
          cover: {
            id: 4,
            fileName: 'red',
            filePath: 'mock/color_group/R.png',
          },
        },
        {
          id: 5,
          abbreviation: 'YR',
          title: 'Yellow Red',
          cover: {
            id: 5,
            fileName: 'yellow red',
            filePath: 'mock/color_group/YR.png',
          },
        },
        {
          id: 6,
          abbreviation: 'Y',
          title: 'Yellow',
          cover: {
            id: 6,
            fileName: 'yellow',
            filePath: 'mock/color_group/Y.png',
          },
        },
        {
          id: 7,
          abbreviation: 'YG',
          title: 'Yellow Green',
          cover: {
            id: 7,
            fileName: 'yellow green',
            filePath: 'mock/color_group/YG.png',
          },
        },
        {
          id: 8,
          abbreviation: 'G',
          title: 'Green',
          cover: {
            id: 8,
            fileName: 'green',
            filePath: 'mock/color_group/G.png',
          },
        },
        {
          id: 9,
          abbreviation: 'BG',
          title: 'Blue Green',
          cover: {
            id: 9,
            fileName: 'blue green',
            filePath: 'mock/color_group/BG.png',
          },
        },
      ],
    }),
  },
];

export default defineMock(MOCKS);
