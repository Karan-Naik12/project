
import "./karan.css"
import img10 from '../assets/phone.png'
import img8 from '../assets/cele.webp'
function karan() {

  return (
<>
    <div className='main'>
        <div className='top'>
            <div className="t1">
                <img src={img8} alt="" srcSet=""className="wish"/>
            </div>
            <div className="t2">
                <p>fan</p>
                <p>wishes</p>
            </div>
            <div className="t3">
                <button className="b1">promote my <br /> business</button>
            </div>
        </div>
        <div className='bottom'>
            <div className="top1">
                <div className="t11"><b>product</b></div>
                <div className="t22">
                  <input type="checkbox" />  personalised video msg

                </div>
                <div className="t33">
                 <input type="checkbox" />   meet&greet
                </div>
                <div className="t44">
                 <input type="checkbox" />   video call
                </div>
                <div className="t55">
                 <input type="checkbox" />   social media pro
                    </div>
            </div>
            <div className="bottom1">
                <div className="b11"><b>sort by</b></div>  
                <div className="b22">
                   <input type="radio"  /> popular</div>  
                <div className="b33">
                    <input type="radio"  />lowest_price
                </div>
                <div className="b44">
                    <input type="radio" /> highest_price</div>        
                </div>
               
                    <img src={img10} alt="" srcSet=""className="p1"/>
                    
                
        </div>
    </div>
</>
  )
}

export default karan
