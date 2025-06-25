export default function getAlertPosition(ref, offsetY = -50, offsetX = 0) {
  if (!ref?.current) return { top: 100, left: 100 };

  const rect = ref.current.getBoundingClientRect();
  return {
    top: rect.top + window.scrollY + offsetY,
    left: rect.left + window.scrollX + offsetX,
  };
}
