
import '../styles/footer.css';

function Footer() {
    const year = new Date().getFullYear();
    return (
        <p className='footer'>
            Copyright © {year} My React App. All rights reserved.
        </p>
    );
}

export default Footer;