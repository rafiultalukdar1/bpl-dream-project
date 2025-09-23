import './App.css'
import NavBar from './components/NavBar/NavBar'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayer/SelectedPlayers'
import { Suspense, useState } from 'react';

const playersPromise = fetch('./players.json').then(res => res.json());


function App() {

  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(600000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  const removePlayer = (p) => {
    const filterData = purchasedPlayers.filter(play => play.playerName !== p.playerName);
    setPurchasedPlayers(filterData);
    setAvailableBalance(availableBalance + parseInt(p.price.split("$").join("").split(",").join("")))
  }

  return (
    <>
    <div className='container'>
      <NavBar availableBalance={availableBalance}></NavBar>
      <div className='container flex justify-between items-center py-[32px]'>
        <h2 className='text-[#131313] text-[28px] font-[700]'>{toggle === true ? "Available Players" : `Selected Player (${purchasedPlayers.length}/6)`}</h2>
        <div>
          <button onClick={() => setToggle(true)} className={`border-[1px] border-[rgba(19,19,19,0.10)] px-[20px] py-[10px] rounded-[10px] rounded-r-none cursor-pointer text-[16px] ${toggle === true ? "bg-[#E7FE29] text-[#131313] font-[700]" : "text-[rgba(19,19,19,0.60)]"}`}>Available</button>
          <button onClick={() => setToggle(false)} className={`border-[1px] border-[rgba(19,19,19,0.10)] px-[20px] py-[10px] rounded-[10px] border-l-0 rounded-l-none cursor-pointer text-[16px] ${toggle === false ? "bg-[#E7FE29] text-[#131313] font-[700]" : "text-[rgba(19,19,19,0.60)]"}`}>Selected <span>({purchasedPlayers.length})</span></button>
        </div>
      </div>

      {
        toggle === true ? <Suspense fallback={<h1 className='text-[30px] text-[#141414] font-[700]'>Players Loading.....</h1>}>
        <AvailablePlayers playersPromise={playersPromise} setAvailableBalance={setAvailableBalance} availableBalance={availableBalance} purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}></AvailablePlayers>
      </Suspense> : <SelectedPlayers purchasedPlayers={purchasedPlayers} removePlayer={removePlayer}></SelectedPlayers>
      }
      
    </div>
    </>
  )
}

export default App
