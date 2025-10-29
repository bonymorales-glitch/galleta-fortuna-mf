import type {Phrasez as PhrasezType } from "../App";
import getRandomNumber from '../utils/getRandomNumber';
import quotes from '../data/phrases.json';
import photo from '../data/photos.json'


interface BtnCardPhraseProps{
    setCardSelected : React.Dispatch<React.SetStateAction<PhrasezType>>
    setBgSelected : React.Dispatch<React.SetStateAction<number>>
}  


const BtnCardPhrase = ({setCardSelected, setBgSelected}: BtnCardPhraseProps) => {
    const changeCardPhrase = (): void => {
        const IndexRandomQuote = getRandomNumber(quotes.length);
        const phraseRamdonQuote = quotes[IndexRandomQuote]
        setCardSelected(phraseRamdonQuote)

        const IndexRandomPhoto = getRandomNumber(photo.length);
        const phraseRamdonPhoto = photo [IndexRandomPhoto]
        setBgSelected(phraseRamdonPhoto)

    };
    
    /*const changeCardPhoto = (): void => {
        const IndexRandom2 = getRandomNumber(quotes.length);
        const photoRamdon = quotes[IndexRandom2]
        setBgSelected(photoRamdon)
     };*/
    return (
    <div>
        <button onClick={changeCardPhrase} className='bg-blue-500 text-white-500 rounded-3xl p-3.5 text-2xl hover:bg-blue-700 transition-colors cursor-pointer'> Haga Rodar Su Suerte</button>
    </div>
  )
}

export default BtnCardPhrase
