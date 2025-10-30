
import Header from './components/header.jsx'
import Card from './components/card.jsx'
import Footer from './components/footer.jsx'
import Avatar from './components/avatar.jsx'
import Details from './components/detail.jsx'
import contacts from './contact.js'
function Hollywood(props) {
  return (
    <>
      {props.contacts.map((contact, index) => (
        <div key={index} className='mclaren-regular' style={{ margin: "30px auto", padding: "10px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", height: "100px", alignItems: "center", justifyContent: "space-evenly", backgroundColor: "lightgrey", maxWidth: "400px", width: "100%", borderRadius: "10px 10px 0 0" }}>
            <p>{contact.name}</p>
            {/* <img className="avatar" src={contact.img} alt="" /> */}
            <Avatar img={contact.img} />
          </div>
          <div style={{ display: "flex", height: "150px", alignItems: "center", justifyContent: "space-evenly", backgroundColor: "darkgrey", maxWidth: "400px", width: "100%", borderRadius: "0 0 10px 10px" }}>
            {/* <p>{contact.number}</p>
            <p>{contact.email}</p> */}
            <Details number={contact.number} email={contact.email} />
          </div>
        </div>
      ))}
    </>
  )
}

function App() {
  return (
    <>
      <div className='mclaren-regular' style={{ textAlign: "center" }}>
        {/* <Header />
        <Card />
        <Footer /> */}
        <h1>My Contact</h1>

        <Hollywood contacts={contacts} />
      </div>
    </>
  )
}

export default App
