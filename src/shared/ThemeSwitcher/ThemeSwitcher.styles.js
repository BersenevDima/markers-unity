import styled from 'styled-components';

export const ThemeSwitcherContainer = styled.label`
  position: relative;

  display: inline-block;

  cursor: pointer;
`;

export const ThemeSwitcherCheckbox = styled.input`
  display: none;
`;

export const ThemeSwitcherIcon = styled.img`
  width: 24px;
  height: 24px;
`;

// export const Container = styled.div`
//   display: flex;
//   flex-direction: ${(props) => (props.isChecked ? 'row' : 'column')};
// `;
