import Contact from './assets/Contact.jsx';
import Hello from './assets/Hello.jsx';
import Counter from './assets/Counter.jsx';

function App() {
  const helloData = [
    {name: "Alice", message: "Hello, Alice!"},
    {name: "Bob", message: "Hello, Bob!"},
    {name: "Charlie", message: "Hello, Charlie!"}
  ];

  return (
    <div>
      <Counter />
      {helloData.map((data, index) => (
        <Hello key={index} name={data.name} message={data.message} />
      ))}

      <Contact email="contact@example.com" phone="123-456-7890" />
    </div>
  );
}

export default App;
