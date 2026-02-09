import React from 'react';
import './MessageCard.css';

const MessageCard = ({ message, onDelete }) => {
  return (
    <div className="message-card">
      <div>
        <p>{message.text}</p>
        <small>
          {new Date(message.createdAt).toLocaleString()}
        </small>
      </div>
      <button onClick={() => onDelete(message._id)}>✖</button>
    </div>
  );
};

export default MessageCard;