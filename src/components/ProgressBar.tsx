import React from "react";

type Props = {
  time: number;
};

const ProgressBar: React.FC<Props> = ({ time }) => (
  <div className="progress-bar">
    <div
      className="progress-fill"
      id="progressFill"
      style={{
        width: `${(time % 60) * (100 / 60)}%`,
        transition: "width 1s linear",
      }}
    />
  </div>
);

export default ProgressBar;
