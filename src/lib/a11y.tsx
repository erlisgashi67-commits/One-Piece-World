import * as React from "react";

/**
 * VisuallyHidden — hides content from sighted users while keeping it
 * accessible to screen readers. Used to give Sheet/Dialog accessible titles.
 */
export const VisuallyHidden = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ style, ...props }, ref) => (
  <span
    ref={ref}
    style={{
      position: "absolute",
      width: 1,
      height: 1,
      padding: 0,
      margin: -1,
      overflow: "hidden",
      clip: "rect(0, 0, 0, 0)",
      whiteSpace: "nowrap",
      borderWidth: 0,
      ...style,
    }}
    {...props}
  />
));
VisuallyHidden.displayName = "VisuallyHidden";
