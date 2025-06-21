export function removeByValueKey(arr, targetValue) {
  return arr.filter((item) => item.value !== targetValue);
}
