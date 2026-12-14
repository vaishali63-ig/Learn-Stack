const Card = ({description,title,image})=>{
    return(
        <div className="w-[20rem] h-[16rem] border border-zinc-100 rounded-lg shadow-lg overflow-hidden cursor-pointer hover:scale-102 transaction-transform ease-in-out duration-300">
            <div className="w-[100%] h-[12rem] border-b border-zinc-100">
                <img className="w-[100%] h-[100%]" src={image} alt="" />
            </div>
            <div className="h-[4rem] flex items-center justify-center">
                <p className="text-blue-400 text-xl text-center font-semibold ">{title}</p>
            </div>
        </div>
    )
}
 export default Card