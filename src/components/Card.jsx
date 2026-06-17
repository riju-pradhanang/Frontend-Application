function Card(props) {
  const { title, text } = props;
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{text}</p>
      <img src="{image}"></img>
    </div>
  );
}

export default Card;
