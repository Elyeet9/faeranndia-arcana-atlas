import * as runtime from "react/jsx-runtime";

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
}: {
  code: string;
  components?: Record<string, React.ComponentType>;
}) {
  const render = evaluate(code);
  return render({ components });
}
