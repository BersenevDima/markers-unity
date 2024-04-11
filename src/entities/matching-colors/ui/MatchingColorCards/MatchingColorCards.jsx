import React, { useEffect, useState } from 'react';
// eslint-disable-next-line import/no-cycle
import { ServerErrorModal } from '@/widgets';
import { API_PREFIX } from '@/shared';
import { useParams } from 'react-router';
import axios from 'axios';
import { MatchingColorCard } from '../MatchingColorCard';
import * as styles from './ColorCards.styles';

export const MatchingColorCards = () => {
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
      {data.matchingColors.map(({ id, markers, cover, number, title }) => (
        <MatchingColorCard key={id} markers={markers} cover={cover} number={number} title={title} />
      ))}
    </styles.Wrapper>
  );
};
