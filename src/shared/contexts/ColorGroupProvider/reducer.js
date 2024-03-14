import { ADD_CARD } from './types';

export const colorReducer = (state, action) => {
  switch (action.type) {
    case ADD_CARD:
      return {
        ...state,
        colorGroups: [...state.colorGroups, action.payload],
      };
    default:
      return state;
  }
};

export const initialState = {
  colorGroups: [],
};
