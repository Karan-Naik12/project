import './new.css'
import img1 from '../assets/salim.jpg'
import img2 from '../assets/sulai.jpg'
import img3 from '../assets/dj.jpg'
import img4 from '../assets/rahul.jpg'
import img5 from '../assets/grtr.webp'
import img6 from '../assets/sea.svg'
function New() {

  return (
<>
<div className="main">
    <div className="top">
        <div className="t-1">
            <p>Brand</p>
            <p>Enquiry</p>
        </div>
        <div className="t-2">
            <p>Our Brand</p>
            <p>Endorsement</p>
        </div>
        <div className="t-3">
            <input type="button" value="Our service ^" className='t33'/>
        </div>
        <div className="t-4">
            <p>Blogs</p>
        </div>
        <div className="t-5">
            <p>Track</p>
            <p>Order</p>
        </div>
        <div className="t-6">
   
            <button className='t66'>
                Enter Celebrity name
            <img src={img6} alt="" className='search-img' />
            </button>
            </div>
        <div className="t-7">
            <p>Enroll As</p>
            <p>Celebrity</p>
        </div>
        <div className="t-8">
            <p>Signup</p>
        </div>
        <div className="t-9">
            <p>/ Login</p>
        </div>
    </div>
    <div className="middle">
        <div className="m1">
            <p>ALL</p>
        </div>
        <div className="m2"></div>
        <div className="m3">
            <div className="m-1">
                <p>Home</p>
            </div>
            <div className="m-2">
                <img src={img5} alt="" srcSet=''className='gtr'/>
            </div>
            <div className="m-3">
                <p>Celebrities</p>
        
            </div>
        </div>
    </div>
    <div className="bottom">
       <button className='b1'>All</button>
       <button className='b1'>Author</button>
       <button className='b1'>Movie Star</button>
       <button className='b1'>TV Star</button>
       <button className='b1'>Music World</button>
       <button className='b1'>Influencer</button>
       <button className='b2'>More</button>
    </div>
    <div className="footer">
        <div className='f1'>
            <div className='f-1'>
                <img src={img1} alt="" srcSet=''className='salim'/>
                <div className='f11'>$14999</div>
            </div>
            <div className='f-11'> 
                <p>Salim Merchant</p>
                <p>Music World</p>
            </div>
        </div>
        <div className='f2'>
            <div className='f-2'>
                <img src={img2} alt=""srcSet=''className='sulai' />
                <div className='f22'>$12900</div>
            </div>
            <div className='f-22'>
                <p>Sulaiman merchant</p>
                <p>Music World</p>
            </div>
        </div>
        <div className='f3'>
            <div className='f-3'>
                <img src={img3} alt=""srcSet=''className='dj' />
                <div className='f33'>$49900</div>
            </div>
            <div className='f-33'>
                <p>DJ Aqeel</p>
                <p>Music World</p>
            </div>
        </div>
        <div className='f4'>
            <div className='f-4'>
                <img src={img4} alt="" srcSet=''className='rahul'/>
                <div className='f44'>$449</div>
            </div>
            <div className='f-44'>
                <p>Rahul Baweja</p>
                <p>Music World</p>
            </div>
        </div>
    </div>
</div>
</>
  )
}

export default New
