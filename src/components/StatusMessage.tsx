import React from "react";

type Props = {
  message: string;
};

const StatusMessage: React.FC<Props> = ({ message }) => (
  <div className={`status-message${message ? " show" : ""}`} id="statusMessage">
    {message}
  </div>
);

export default StatusMessage;
