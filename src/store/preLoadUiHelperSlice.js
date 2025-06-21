export const loadThemeValueState = () => {
  try {
    const serializedState = localStorage.getItem("themeValue");
    if (serializedState === null) {
      return false;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return false;
  }
};
