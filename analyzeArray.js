function analyzeArray(array) {
  const length = array.length;

  const sum = array.reduce((total, number) => {
    return total + number;
  }, 0);

  const minimum = Math.min(...array);
  const maximum = Math.max(...array);
  const average = sum / length;

  return {
    average,
    max: maximum,
    min: minimum,
    length,
  };
}

export default analyzeArray;