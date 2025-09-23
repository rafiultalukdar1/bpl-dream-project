import React, { useState } from 'react';

const PlayerCard = ({player, setAvailableBalance, availableBalance, purchasedPlayers, setPurchasedPlayers}) => {

    const [isSelected, setIsSelected] = useState(false);

    const handlePrice = (playerData) => {
        const playerPrice = parseInt(playerData.price.split("$").join("").split(",").join(""))
        if(availableBalance < playerPrice) {
            alert("Your balance is too low")
            return
        }
        if(purchasedPlayers.length === 6){
            alert("6 Players already selected")
            return
        }
        setIsSelected(true),
        setAvailableBalance(availableBalance - playerPrice)
        setPurchasedPlayers([...purchasedPlayers, playerData])
    }

    return (
        <div>
            <div className='rounded-[16px] border border-[rgba(19,19,19,0.10)] p-[20px]'>
                <img className='w-full h-[300px] object-cover rounded-[14px]' src={player.playerImage} alt="" />
                <h2 className='text-[21px] font-semibold pt-[22px]'>👤 {player.playerName}</h2>
                <div className='flex justify-between items-center border-b border-[rgba(19,19,19,0.1)] py-[14px]'>
                    <h3 className='text-[#131313] opacity-50 text-[16px] font-[500]'>🏴 {player.playerCountry}</h3>
                    <span className='rounded-lg bg-[rgba(19,19,19,0.05)] py-[8px] px-[16px] text-[#131313] text-sm font-[600]'>{player.playingRole}</span>
                </div>
                <h4 className='text-[#131313] text-base font-[600] pt-[14px]'>Rating: {player.rating}</h4>
                <div className='flex justify-between items-center py-[12px]'>
                    <h4 className='text-[#131313] text-base font-semibold'>Style:</h4>
                    <span className='text-[rgba(19,19,19,0.7)] text-[16px]'>{player.style}</span>
                </div>
                <div className='flex justify-between items-center'>
                    <h4 className='text-[#131313] text-[16px] font-semibold'>Price: {player.price}</h4>
                    <button disabled={isSelected} onClick={() => {handlePrice(player)}} className='rounded-[8px] border border-[rgba(19,19,19,0.1)] bg-[#fff] py-[8px] px-[16px] text-[#131313] text-sm font-[600] cursor-pointer hover:bg-[#E7FE29] duration-300 disabled:cursor-not-allowed disabled:bg-[#f0fe72d8]'>{isSelected === true ? "Selected" : "Choose Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;