function Card(props){
    return(
    
        <div className="w-64 bg-white rounded-2xl shadow-lg p-5 text-center">
            <h1 className="text-xl font-bold text-slate-800 mb-3">{props.name}</h1>
            <img className="w-full h-40 object-cover rounded-lg mb-3" src={props.image}alt="" />
            <p className="text-slate-600 text-sm">{props.text}</p>
        </div>
    )
}
export default Card