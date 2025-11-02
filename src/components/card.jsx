import '../styles/card.css';
function Card(props) {
    return (<div className='box-shodow'>
        <h4>{props.title}</h4>
        <p>{props.content}</p>
    </div>);
}
export default Card;