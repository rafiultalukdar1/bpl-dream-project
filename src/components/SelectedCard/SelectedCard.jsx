import React from 'react';

const SelectedCard = ({player, removePlayer}) => {

    const handleRemove = () => {
        removePlayer(player)
    }

    return (
        <div>
            <div className='flex justify-between items-center rounded-[16px] border border-[rgba(19,19,19,0.10)] sm:p-[24px] p-[12px] mb-[16px]'>
                <div className='flex items-center gap-[24px]'>
                    <img className='w-[80px] h-[80px] object-cover rounded-[8px]' src={player.playerImage} alt="" />
                    <div>
                        <h2 className='text-[#131313] text-[20px] sm:text-[24px] font-[600]'>{player.playerName}</h2>
                        <p className='text-[rgba(19,19,19,0.60)] text-[16px]'>{player.price}</p>
                    </div>
                </div>
                <div>
                    <img onClick={handleRemove} className='cursor-pointer' src="https://i.ibb.co.com/mVwRbh1M/Frame.png" alt="" />
                </div>
            </div>
        </div>
    );
};

export default SelectedCard;