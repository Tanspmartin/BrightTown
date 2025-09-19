import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const DelayedLink = ({ to, delay = 500, children, className, onClick, ...props }) => {
  const navigate = useNavigate();
  const [disabled, setDisabled] = useState(false);

  const handleClick = (e) => {
    e.preventDefault(); // stop immediate navigation
    if (disabled) return;

    setDisabled(true);

    // Call any onClick passed from Nav.Link
    if (onClick) onClick(e);

    setTimeout(() => {
      navigate(to);
    }, delay);
  };

  return (
    <span
      onClick={handleClick}
      className={className}
      style={{ cursor: "pointer" }}
      {...props}
    >
      {children}
    </span>
  );
};

export default DelayedLink;
