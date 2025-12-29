import React from 'react'
// import InstagramIcon from '@mui/icons-material/Instagram'
// import TwitterIcon from '@mui/icons-material/Twitter'
// import FacebookIcon from '@mui/icons-material/Facebook'
// import LinkedInIcon from '@mui/icons-material/LinkedIn'
import InstaLogo from '../assets/instalogo.png'
import FacebookLogo from '../assets/facebooklogo.png'
import TwitterLogo from '../assets/twitterlogo.png'
import LinkedInLogo from '../assets/linkedinlogo.png'
import YoutubeLogo from '../assets/youtubelogo.png'
import '../styles/Footer.css'

const Footer = () => {
    return (
        <div className="footer">
            {/* <div className="socialMedia">
                <InstagramIcon  className='insta'/>
                <TwitterIcon />
                <FacebookIcon />
                <LinkedInIcon />
            </div> */}
            <div className="footerlogos">
                <a href="https://www.instagram.com" target='blank'><img src={InstaLogo} alt="InstaLogo" className="logo" /></a>
                <a href="https://www.facebook.com" target='blank'><img src={FacebookLogo} alt="FacebookLogo" className="logo" /></a>
                <a href="https://www.twitter.com" target='blank'><img src={TwitterLogo} alt="TwitterLogo" className="logo" /></a>
                <a href="https://www.linkedin.com" target='blank'><img src={LinkedInLogo} alt="LinkedInLogo" className="logo"/></a>
                <a href="https://www.youtube.com" target='blank'><img src={YoutubeLogo} alt="YoutubeLogo" className="logo"/></a>
            </div>

            <a href="mailto:mydreamcafe"> &copy; 2025 mydreamcafe.com </a>
          
        </div>
    )
}

export default Footer
