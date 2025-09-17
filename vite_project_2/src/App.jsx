import './App.css';
import Counter from './components/Counter';
import Products from './components/Products';

function App() {
  const products = [
    { name: 'Nokia X3', price: 12000 },
    { name: 'Samsung S25 Ultra', price: 120000 },
    { name: 'Oppo x15', price: 13000 },
  ];

  const forAlert = () => {
    alert('Alerting');
  };

  return (
    <>
    <Counter />
      {products.map((product) => (
        <Products 
        product={product} 
        alert={forAlert}
        ></Products>
      ))}
    </>
  );
}

export default App;
