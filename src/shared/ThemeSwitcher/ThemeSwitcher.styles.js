import styled from 'styled-components';

export const Container = styled.label`
  position: relative;

  display: inline-block;

  cursor: pointer;
`;

export const Checkbox = styled.input`
  display: none;
`;

export const Icon = styled.img`
  width: 24px;
  height: 24px;
`;

// export const Container = styled.div`
//   display: flex;
//   flex-direction: ${(props) => (props.isChecked ? 'row' : 'column')};
// `;
