import React from 'react';
import logoImg from '../../assets/images/logo.png'
import dollerImg from '../../assets/images/dollar.png'


const NavBar = ({availableBalance}) => {
    return (
        <>
          <div className='container flex justify-between items-center py-5'>
              <div>
                  <img src={logoImg} alt="" />
              </div>
              <div className='flex items-center gap-2 rounded-[8px] border border-[rgba(19,19,19,0.1)] bg-[#FFF] py-[12px] px-[20px]'>
                  <span className='font-[600] text-[16px]'>{availableBalance}</span>
                  <span className='font-[600] text-[16px]'>Coin</span>
                  <span><img src={dollerImg} alt="" /></span>
              </div>
          </div>
        </>
    );
};


export default NavBar;