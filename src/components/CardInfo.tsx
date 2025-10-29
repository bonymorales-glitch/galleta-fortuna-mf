import type {Phrasez as PhrasezType } from "../App";

interface cardSelectedProps {
  cardSelected : PhrasezType;
}

const CardInfo = ({cardSelected} : cardSelectedProps) => {
  return (
    <div className="max-w-6xl shadow-md rounded-2xl p-2  border-amber-300">
      <ul className='text-black p-8 bg-violet-200 color-white rounded-2xl font-serif text-3xl'>
            <li className="text-5xl font-medium text-cyan-950">{cardSelected.phrase}</li>
            <li className="mt-3 text-slate-600 text-3xl text-center">Autor: {cardSelected.author}</li>
      </ul>
    </div>
  )
}

export default CardInfo
