import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';

const AvailablePlayers = ({playersPromise, setAvailableBalance, availableBalance, purchasedPlayers, setPurchasedPlayers}) => {

    const playersData = use(playersPromise)

    return (
        <div className='container grid md:grid-cols-2 lg:grid-cols-3 gap-[20px]'>
            {
                playersData.map(player => <PlayerCard player={player} setAvailableBalance={setAvailableBalance} availableBalance={availableBalance} purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}></PlayerCard>)
            }
        </div>
    );
};

export default AvailablePlayers;