import React from "react";
import { useTilt } from "../lib/motion";

// A button or link with 3D pointer tilt and a radial spotlight sheen.
const Tilt = ({ as: Tag = "a", className = "", variant = "ghost", max = 7, children, ...rest }) => {
  const ref = useTilt(max);
  return (
    <Tag ref={ref} className={`tilt-btn tilt-btn--${variant} ${className}`} {...rest}>
      <span className="tilt-btn__label">{children}</span>
    </Tag>
  );
};

export default Tilt;
