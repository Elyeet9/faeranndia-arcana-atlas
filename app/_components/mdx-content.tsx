import * as runtime from "react/jsx-runtime";
import { linkifyMdx, type CrossRef } from "./cross-refs";

type MDXModule = {
  default: (props: {
    components?: Record<string, React.ComponentType>;
  }) => React.ReactNode;
};

const evaluate = (code: string): MDXModule["default"] => {
  const fn = new Function(code);
  return (fn(runtime) as MDXModule).default;
};

export function MDXContent({
  code,
  components,
  crossRefs,
}: {
  code: string;
  components?: Record<string, React.ComponentType>;
  /** When provided, mentions of any term get auto-linked to its href. */
  crossRefs?: CrossRef[];
}) {
  const render = evaluate(code);
  const node = render({ components });
  if (crossRefs && crossRefs.length > 0) return linkifyMdx(node, crossRefs);
  return node;
}
