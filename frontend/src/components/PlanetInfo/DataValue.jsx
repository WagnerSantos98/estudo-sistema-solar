import { splitExponent } from '../../utils/format';

// Exibe valores como "5,97 × 10^24 kg" com o expoente sobrescrito
const DataValue = ({ value }) => {
  const parts = splitExponent(value);
  if (!parts) return value;
  return (
    <>
      {parts.before}
      <sup>{parts.exponent}</sup>
      {parts.after}
    </>
  );
};

export default DataValue;
