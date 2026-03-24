import React from 'react';
import './partner.css';
import growth from '../assets/growth.png'
import access from '../assets/access.png'
import membership from '../assets/membership.png'
import participants from '../assets/participants.png'
import infra from '../assets/infra.png'

const MyComponent = () => {
  return (
    <section className="partner-section">

      <div className="left-partner">
        <div className="colorful-text">WHY PARTNER WITH US</div>

        <h4>An Ecosystem Built on</h4>

        <h2 className="colorful-heading">
          Structure <br /> and Responsibility
        </h2>

        <p className="left-partner-para">
          The ecosystem is built on a foundation of structured participation,
          transparent governance, and sustainable value creation.
        </p>
      </div>

      <div className="right-partner">

        <div className="card">
          <h3>Growth</h3>
       <img src={growth} className='image-cards'  />
          <p>Sustainable expansion through structured participation and transparent governance.</p>
        </div>

        <div className="card">
          <h3>Participants</h3>
           <img src={participants} className='image-cards' />
          <p>Active contributors driving the ecosystem forward.</p>
        </div>

        <div className="card">
          <h3>Lifetime Membership</h3>
           <img src={membership}  className='image-cards' />
          <p>With just one payment, you'll get permanent access to the course.</p>
        </div>

        <div className="card">
          <h3>Infrastructure</h3>
           <img src={infra} className='image-cards'  />
          <p>Operational systems designed for efficiency and reliability.</p>
        </div>

        <div className="card">
          <h3>Access to Community</h3>
           <img src={access} className='image-cards' />
          <p>Join our private community to connect with like-minded individuals.</p>
        </div>

      </div>

    </section>
  );
};

export default MyComponent;