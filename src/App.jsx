
import Header from './components/header.jsx'
import Card from './components/card.jsx'
import Footer from './components/footer.jsx'
import notes from './notes.js'

function App() {
  return (
    <>
      <div className='mclaren-regular' style={{ textAlign: "center" }}>
        <Header />
        <div className='cards'>
          {notes.map((note, index) =>
            <Card key={index} title={note.title} content={note.content} />
          )}
        </div>
        <Footer />
      </div>
    </>
  )
}

export default App
