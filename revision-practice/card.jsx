function Card(props){
    return(
        <div>
            <h1>title:{props.title}</h1>
            <p>desc:{props.description}</p>
            <img src={props.image} alt="" />
        </div>
    )
}
export default Card