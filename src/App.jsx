import Rating from './components/Rating'

const App = () => {
  return (
  <div>
    <Rating />
    <Rating 
      heading = "How do you feel about React?"
      feedbackMessages = {[
        "Hate it",
        "Dislike",
        "Dont care",
        "Like it",
        "Hell yeah!"
      ]}
      />
  </div>
  )
  
}

export default App