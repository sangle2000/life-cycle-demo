import React from "react";

type Props = {
  running: boolean;
  paused: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onStop: () => void;
};

const Controls: React.FC<Props> = ({
  running,
  paused,
  onStart,
  onPause,
  onResume,
  onReset,
  onStop,
}) => (
  <div className="controls">
    {!running || paused ? (
      <button
        className="control-btn start-btn"
        id="startBtn"
        onClick={paused ? onResume : onStart}
      >
        {paused ? "Tiếp Tục" : "Bắt Đầu"}
      </button>
    ) : (
      <button className="control-btn pause-btn" id="pauseBtn" onClick={onPause}>
        Tạm Dừng
      </button>
    )}
    <button className="control-btn reset-btn" id="resetBtn" onClick={onReset}>
      Đặt Lại
    </button>
    {running && !paused && (
      <button
        className="control-btn"
        style={{ background: "#e74c3c", color: "#fff" }}
        onClick={onStop}
      >
        Dừng
      </button>
    )}
  </div>
);

export default Controls;
