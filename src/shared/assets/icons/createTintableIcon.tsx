import {
  Children,
  cloneElement,
  isValidElement,
  type FC,
  type ReactElement,
  type ReactNode,
} from "react";
import type { SvgProps } from "react-native-svg";

type TintableSvgElementProps = {
  children?: ReactNode;
  fill?: string;
  stroke?: string;
};

function hasTintableColor(value?: string) {
  return (
    value !== undefined &&
    value !== "none" &&
    value !== "currentColor" &&
    value !== "transparent"
  );
}

function tintSvgTree(node: ReactNode, color: string): ReactNode {
  if (!isValidElement<TintableSvgElementProps>(node)) {
    return node;
  }

  const nextChildren =
    node.props.children === undefined
      ? undefined
      : Children.map(node.props.children, (child) => tintSvgTree(child, color));

  const nextProps: Partial<TintableSvgElementProps> = {};

  if (hasTintableColor(node.props.fill)) {
    nextProps.fill = color;
  }

  if (hasTintableColor(node.props.stroke)) {
    nextProps.stroke = color;
  }

  if (nextChildren !== undefined) {
    nextProps.children = nextChildren;
  }

  return cloneElement(node, nextProps);
}

export function createTintableIcon(
  IconComponent: FC<SvgProps>,
  displayName: string,
) {
  function TintableIcon({ color, ...props }: SvgProps) {
    if (!color) {
      return <IconComponent {...props} />;
    }

    const iconTree = IconComponent({ ...props, color });

    return tintSvgTree(iconTree, color) as ReactElement;
  }

  TintableIcon.displayName = displayName;

  return TintableIcon;
}
