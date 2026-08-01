'use strict'
const {Tab}= require('../components/Tab')
const {AppBar}= require('../components/AppBar')

const About= ()=>{
    return(
        <div className="flex-column bg-blue-100">
            {/* header */}
            <AppBar  />
          <div className="flex-1 ">
          <div className='flex-row gap-4 '>
            <div className='card'>
                <h1>Ampunt</h1>
            </div>
            <div className='card'>
                <h1>Ampunt</h1>
            </div>
            
          
          </div>
          </div>
          {/* footer */}
            <Tab active="About" />
        </div>
    )
}
module.exports={About}