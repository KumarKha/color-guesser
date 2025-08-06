import React from "react";

import "../styles/ColorBox.css";

export const ColorBox = ({ color }) => {
  return (
    <>
      <div
        className="colorBox"
        style={{ backgroundColor: `${color.colorString}` }}
      >
        {" "}
      </div>
    </>
  );
};
