/**
 * ripple.js — Button ripple micro-interaction.
 * Attach to any .btn element: onPointerDown={ripple}
 */
export default function ripple(e) {
  const button = e.currentTarget;
  const circle = document.createElement("span");
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${e.clientX - button.getBoundingClientRect().left - radius}px`;
  circle.style.top = `${e.clientY - button.getBoundingClientRect().top - radius}px`;
  circle.classList.add("ripple");

  // Remove any previous ripple so rapid clicks don't stack DOM nodes
  const old = button.querySelector(".ripple");
  if (old) old.remove();

  button.appendChild(circle);
  setTimeout(() => circle.remove(), 650);
}
