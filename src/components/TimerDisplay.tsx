import React from "react";

type Props = {
  time: number;
  formatTime: (seconds: number) => string;
  running: boolean;
};

const TimerDisplay: React.FC<Props> = ({ time, formatTime, running }) => (
  <div className={`time-display${running ? " running" : ""}`} id="timeDisplay">
    {formatTime(time)}
  </div>
);

export default TimerDisplay;
