import React, { useState, useEffect } from 'react';
// eslint-disable-next-line import/no-cycle
import { ServerErrorModal } from '@/widgets';
import { getFileLink, API_PREFIX } from '@/shared';
import axios from 'axios';
import { useParams } from 'react-router';
import { MatchingColorCards } from '../MatchingColorCards';
import * as styles from './MatchingColors.styles';

export const MatchingColors = () => {
  const [data, setData] = useState(null);
  const { colorid } = useParams();
  const [isError, setIsError] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_PREFIX}Colors/${colorid}`);
        setData(response.data);
      } catch (error) {
        setIsError(true);
      }
    };

    fetchData();
  }, [colorid]);

  if (!data || data === undefined) {
    return <div>Loading</div>;
  }

  if (isError) {
    return <ServerErrorModal />;
  }

  return (
    <styles.Wrapper>
      <styles.TextBlock>
        <styles.Title>С этим цветом сочетаются</styles.Title>
      </styles.TextBlock>
      <styles.MatchingBlock>
        <styles.Cover src={getFileLink(data.cover)} alt="Cover" />
        <MatchingColorCards cards={getFileLink(data.MatchingColorCards)} />
      </styles.MatchingBlock>
    </styles.Wrapper>
  );
};
