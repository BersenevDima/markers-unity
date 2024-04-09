import React from 'react';
import {
  Arrow,
  Button,
  ComponentThemes,
  Paths,
  ThemeSwitcher,
  useColorCardContext,
} from '@/shared';
import { Link } from 'react-router-dom';
import * as styles from './ColorCardHeader.styles';

export const ColorCardHeader = () => {
  const { data: { data } = {}, isLoading, isError } = useColorCardContext();

  if (!data && (isLoading || isError)) return undefined;

  return (
    <styles.Wrapper>
      <styles.InfoBlock>
        <Button theme={ComponentThemes.Transparent}>
          <Link to={Paths.Catalog.path}>
            <Arrow />
          </Link>
        </Button>
        <styles.TextBlock>
          <styles.Abbreviation>{data.abbreviation}</styles.Abbreviation>
          <styles.Title>{data.title}</styles.Title>
        </styles.TextBlock>
      </styles.InfoBlock>
      <ThemeSwitcher />
    </styles.Wrapper>
  );
};
