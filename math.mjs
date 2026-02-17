// ES Module sintaksisi
export function multiply(a, b) {
  if (typeof a !== "number" || typeof b !== "number")
    throw new Error("Both arguments must be numbers");
  return a * b;
}

export function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number")
    throw new Error("Both arguments must be numbers");

  if (b === 0) throw new Error("Division by zero");
  return a / b;
}
