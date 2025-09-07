import { Component } from "react";
import "./App.css";

type State = {
  time: number; // thời gian tính bằng giây
  running: boolean;
  paused: boolean;
  message: string;
};

class App extends Component<{}, State> {
  intervalId: ReturnType<typeof setInterval> | null = null;

  constructor(props: {}) {
    super(props);
    this.state = {
      time: 0,
      running: false,
      paused: false,
      message: "",
    };
    console.log("App constructor: Khởi tạo component");
  }

  componentDidMount() {
    console.log("App componentDidMount: Component đã được mount vào DOM");
  }

  componentDidUpdate(prevProps: {}, prevState: State) {
    if (prevState.time !== this.state.time) {
      console.log(
        `App componentDidUpdate: Thời gian thay đổi từ ${prevState.time} -> ${this.state.time}`
      );
    }
    if (prevState.running !== this.state.running) {
      console.log(
        `App componentDidUpdate: Trạng thái running thay đổi từ ${prevState.running} -> ${this.state.running}`
      );
    }
  }

  componentWillUnmount() {
    console.log(
      "App componentWillUnmount: Component sẽ bị unmount, dọn dẹp interval"
    );
    if (this.intervalId) clearInterval(this.intervalId);
  }

  startTimer = () => {
    if (this.state.running && !this.state.paused) return;
    this.setState({ running: true, paused: false, message: "" }, () => {
      if (!this.intervalId) {
        this.intervalId = setInterval(() => {
          this.setState((prev) => ({ time: prev.time + 1 }));
        }, 1000);
      }
    });
  };

  pauseTimer = () => {
    if (this.state.running && !this.state.paused) {
      this.setState({ paused: true, message: "Đã tạm dừng đồng hồ." });
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }
  };

  resumeTimer = () => {
    if (this.state.running && this.state.paused) {
      this.setState({ paused: false, message: "" }, () => {
        if (!this.intervalId) {
          this.intervalId = setInterval(() => {
            this.setState((prev) => ({ time: prev.time + 1 }));
          }, 1000);
        }
      });
    }
  };

  resetTimer = () => {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.setState({
      time: 0,
      running: false,
      paused: false,
      message: "",
    });
  };

  stopTimer = () => {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.setState({
      running: false,
      paused: false,
      message: `Đã dừng! Thời gian: ${this.formatTime(this.state.time)}`,
    });
  };

  formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
      .toString()
      .padStart(2, "0");
    const m = Math.floor((seconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  render() {
    const { time, running, paused, message } = this.state;
    return (
      <div className="timer-container">
        <div className="timer-header">
          <h1 className="timer-title">Đồng Hồ Đếm Thời Gian</h1>
        </div>
        <div className="mode-selector">
          <button className="mode-btn active" data-mode="stopwatch">
            Bấm Giờ
          </button>
        </div>
        <div className="time-display" id="timeDisplay">
          {this.formatTime(time)}
        </div>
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
        <div className="controls">
          {!running || paused ? (
            <button
              className="control-btn start-btn"
              id="startBtn"
              onClick={paused ? this.resumeTimer : this.startTimer}
            >
              {paused ? "Tiếp Tục" : "Bắt Đầu"}
            </button>
          ) : (
            <button
              className="control-btn pause-btn"
              id="pauseBtn"
              onClick={this.pauseTimer}
            >
              Tạm Dừng
            </button>
          )}
          <button
            className="control-btn reset-btn"
            id="resetBtn"
            onClick={this.resetTimer}
          >
            Đặt Lại
          </button>
          {running && !paused && (
            <button
              className="control-btn"
              style={{ background: "#e74c3c", color: "#fff" }}
              onClick={this.stopTimer}
            >
              Dừng
            </button>
          )}
        </div>
        <div className="status-message" id="statusMessage">
          {message}
        </div>
      </div>
    );
  }
}

export default App;
