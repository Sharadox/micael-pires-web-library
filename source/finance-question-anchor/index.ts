/**
 * The page address of an open question's card (`open-question-<identifier>`), for links to it (`#…`).
 *
 * @example
 * <a href={`#${openQuestionAnchor("usdt-flow")}`}>An Unknown USDT Flow</a>
 */
export const openQuestionAnchor = (identifier: string) => `open-question-${identifier}`;
