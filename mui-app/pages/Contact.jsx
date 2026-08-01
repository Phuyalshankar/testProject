'use strict'
const {Tab}= require('../components/Tab')
const Contact= ()=>{
    return(
        <div className="flex-column bg-blue-100">
            {/* header */}
          <div className="flex-1">
            <p className="bg-blue-100">helleo Contact</p>
          </div>
          {/* footer */}
            <Tab active="Contact" />
        </div>
    )
}
module.exports={Contact}