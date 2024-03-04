import { ADD_CARD } from './types';

export const colorGroupsReducer = (state, action) => {
  switch (action.type) {
    case ADD_CARD:
      return {
        ...state,
        colorGroups: [...state.initialState, action.payload],
      };
    default:
      return state;
  }
};

export const initialState = {
  colorGroups: [],
};
