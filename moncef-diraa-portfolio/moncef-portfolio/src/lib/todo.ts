// Les champs commençant par "[" sont des placeholders : visibles en dev
// (npm run dev) pour penser à les remplir, masqués sur le site publié.
export const isTodo = (s?: string) => !s || s.trim().startsWith("[");
export const showTodo = process.env.NODE_ENV === "development";
export const shown = (s?: string) => (isTodo(s) ? (showTodo ? s ?? "" : "") : s!);
