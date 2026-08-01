'use strict';
const { Tab } = require('../components/Tab');
const Home = () => {
    return (
        <div className="flex-col items-center bg-white h-full w-full">
            {/* header */}
           
            <div className='flex-1 w-full h-full bg-gradient-blue-100-red-100'>
                <div className='w-full center mt-10 '>
                    <div className='flex-center w-30 h-30 bg-blue-500 circle'>
                       <h1 className='text-white'>🐬</h1>
                    </div>
                </div>
                <div className='flex-1 flex'>
                   <div className='card gap-4'>
                    <h1 className='text-center  w-full'>Hello Word</h1>
                    <label htmlFor="email">Enter Email</label>
                         <input type="text" placeholder='test 1' />
                            <label htmlFor="email">Enter Password</label>
                         <input type="text" placeholder='test-2' />
                         <button className='rounded-10 my-4 mt-8'>Login</button>
                          <p className='w-full text-right text-xs'>do have no register</p>
                   </div>
                </div>
            </div>
            {/* footer */}
            <Tab active="Home" />
        </div>
    );
};

module.exports = { Home };