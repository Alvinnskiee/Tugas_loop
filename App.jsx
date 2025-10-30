// function App() {
//   const products = [
//   { id: 1, name: 'Laptop', price: 10000000 },
//   { id: 2, name: 'Mouse', price: 150000 },
//   { id: 3, name: 'Keyboard', price: 300000 }
// ];


//   return (
//     <>
//     <h1 className="text-danger">Belajar Looping</h1>
//     <h3>Daftar Nama Populer</h3>
//     <hr />
//     <table className="table border">

//       <thead>

//       <tr className="bg-dark text-light">
//         <td>No</td>
//         <td>Name</td>
//         <td>Price</td>
//       </tr>

//       </thead>

//       <tbody>
//         {products.map(product => (
//         <tr key={product.id}>
//          <td>{product.id}</td>
//          <td>{product.name}</td>
//          <td>{product.price}</td>
//       </tr>
//         ))}
//       </tbody>

//     </table>
//     </>
//   )
// }
// export default App

function Gambar(props) {
  return (
    <div style={{
      border: '3px solid #555',
      borderRadius: '10px',
      backgroundColor: '#222',
      padding: '10px',
      width: '220px',
      textAlign: 'center',
      margin: '10px',
    }}>
      <img src={props.img} alt={props.nama} width={200} style={{ borderRadius: '8px' }} />
      <p style={{ marginTop: '8px', fontWeight: 'bold', color: '#fff' }}>{props.nama}</p>
    </div>
  )
}

import Ling from './assets/img/ling1.jpg'
import Fanny from './assets/img/fanny1.jpeg'
import Guin from './assets/img/guin2.jpg'
import Lunox from './assets/img/lunox1.jpg'
import Masha from './assets/img/masha1.jpg'
import Vexana from './assets/img/vexana1.jpg'

function App() {
  const heroes = [
    { img: Ling, nama: 'Ling' },
    { img: Fanny, nama: 'Fanny' },
    { img: Guin, nama: 'Guinevere' },
    { img: Lunox, nama: 'Lunox' },
    { img: Masha, nama: 'Masha' },
    { img: Vexana, nama: 'Vexana' },
  ]

  return (
    <div style={{
      backgroundColor: '#0a0a0a',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <h1 style={{
        color: '#fff',
        textAlign: 'center',
        marginBottom: '20px',
        fontFamily: 'Arial, sans-serif',
      }}>
        Hero Mobile Legend
      </h1>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
      }}>
        {heroes.map((hero, index) => (
          <Gambar key={index} img={hero.img} nama={hero.nama} />
        ))}
      </div>
    </div>
  )
}

export default App

