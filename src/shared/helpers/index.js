import { API_SERVER, PluralSuffixes } from '../constants';

export const getFileLink = (src) => (API_SERVER ? `${API_SERVER}/${src}` : src);

export const getSuffixByLocale = ({ locale = 'ru-RU', number }) => {
  const rules = new Intl.PluralRules(locale);

  const pluralForm = rules.select(number);

  return PluralSuffixes[pluralForm];
};
