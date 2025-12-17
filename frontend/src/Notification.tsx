interface Props {
  setMessage: (m: string | null) => void;
  message: string | null;
}

const Notification = ({ message, setMessage }: Props) => {
  if (!message) {
    return null;
  }
  setTimeout(() => {
    setMessage(null);
  }, 5000);

  const style = { borderStyle: "solid", background: `LightGray`, color: "red" };

  return <div style={style}>{message}</div>;
};

export default Notification;
