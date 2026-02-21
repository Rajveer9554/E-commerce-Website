export function Cardone({ title, price, button, image }) {
  return (
    <div>
      <div className="w-60 m-5 flex flex-col items-center text-black border-5 bg-white rounded-2xl border-gray-400 ">
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-xl font-bold mt-5 text-black">{title}</h1>
          <p className="text-xl font-semibold text-center mt-2">{price}</p>
          <img src={image} alt={title} className="w-80 h-50 object-contain" />
        </div>
      </div>
      <button className="rounded-xl px-2 py-1 bg-indigo-500  mb-10 mx-10">
        {button}
      </button>
    </div>
  );
}
