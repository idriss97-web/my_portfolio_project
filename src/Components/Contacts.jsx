import profileImage from '../assets/images/idriss_profile.jpeg'
import { useState } from 'react'
const Contacts = () => {

    const [formData, setformData] = useState({ name: '', email: '', message: '' })
    const [loading, setLoading] = useState(false);
    const handleChanges = (e) => {
        const { name, value } = e.target
        setformData({ ...formData, [name]: value })
    }

    const sendEmail = async (e) => {
        e.preventDefault()
        setLoading(true)
        console.log(formData)
        setTimeout(() => {
            setLoading(false)
        }, 2000)
        setformData({ name: '', email: '', message: '' })
    }

    return (
        <section className="contact-section">
            <div class="route">Contact</div>
            <div class="contact-box">
                <div className="profile-image">
                    <img src={profileImage} alt="" />
                </div>
                <div class="msg">
                    <form onSubmit={sendEmail}>
                        <div className="form-group">
                            <label htmlFor="username">Username</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChanges} placeholder="username" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChanges} placeholder="Enter your email address" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea name="message" value={formData.message} onChange={handleChanges} cols={16} row={16} id="message-box" placeholder="write your message here..." ></textarea>
                        </div>

                        <div className="form-group">
                            <button href="#" style={{ alignSelf: 'end', marginBottom: '10px', cursor: 'pointer' }}>
                                {
                                    loading ? <h4 style={{color:'#E14B3D',fontSize:'20px'}}>Sending mail....!</h4> : 'Send Message'
                                }
                            </button>
                        </div>
                    </form>

                </div>

            </div>
        </section>
    )
}


export default Contacts