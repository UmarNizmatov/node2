export function greet(name) {
  if (name === undefined) name = "user";
  if (typeof name !== "string") {
    throw new Error("Name must be a string");
  }
  if (!name.trim()) name = "user";

  return `Hello ${name}!`;
}
