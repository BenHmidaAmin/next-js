import React from 'react'

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="page-container">
        <h1 className="page-title">Get In Touch</h1>
        
        <div className="contact-form-container">
          <form className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your name" />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="your@email.com" />
            </div>
            
            <div className="form-group">
              <label>Message</label>
              <textarea rows={6} placeholder="How can we help you?"></textarea>
            </div>
            
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
        
        <p className="contact-note">Nraj3o 3likom ba3ed 24 hours.</p>
      </div>
    </div>
  );
}

export default Contact
