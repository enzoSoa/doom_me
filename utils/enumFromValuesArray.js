export function enumFromValuesArray(valuesArray) {
  return Object.fromEntries(
    valuesArray.map(value => [
      value.toUpperCase(),
      value,
    ]),
  );
} 
