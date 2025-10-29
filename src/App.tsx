import { useState } from 'react';
import getRandomNumber from './utils/getRandomNumber';
import quotes from './data/phrases.json';
import CardInfo from './components/CardInfo';
import BtnCardPhrase from './components/BtnCardPhrase';
import photos from './data/photos.json'

export interface Phrasez {
  phrase: string;
  author?: string;
  image?: number;
}

function App() {
  const cardIndexRandomQuotes = getRandomNumber(quotes.length);
  const cardIndexRandomPhotos = getRandomNumber(photos.length);

  const [cardSelected, setCardSelected] = useState<Phrasez>(quotes[cardIndexRandomQuotes]);
  const [bgSelected, setBgSelected] = useState<number>(photos[cardIndexRandomPhotos]);
  
  const imgeStyles = {
    backgroundImage:`url(/img/fondo${bgSelected}.jpg)`
  }

  return (
    <main style={imgeStyles}className="flex flex-col min-h-screen bg-no-repeat items-center bg-cover gap-5 p-4 not-last:justify-center">
      <h1 className="text-center text-green-600 bould text-6xl bg-amber-50">GALLETA DE LA FORTUNA</h1>
      
      <CardInfo cardSelected = {cardSelected}/> 
      <BtnCardPhrase setCardSelected = {setCardSelected} setBgSelected = {setBgSelected}/> 

    </main>
    
  )
}

export default App
