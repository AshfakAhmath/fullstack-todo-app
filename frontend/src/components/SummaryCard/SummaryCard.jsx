import "./SummaryCard.css";

function SummaryCard(props) {
  return (
    <div className="summaryCard">
      <h3>{props.title}</h3>
      <p>{props.count}</p>
      <p>{props.description}</p>
    </div>
  );
}

export default SummaryCard;
