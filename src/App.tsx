// npm create vite
// .
// riakt
// typeSkript
// no
// yes 
// cls
// npm run dev
// контр c


// import React from 'react'
// import { Link, Route, Routes } from 'react-router-dom'
// // import Home from './Home'
// import Home from "./pages/Home";  
// import "./App.css";


// function App() {
//   return (
//     <div className=''>
//       <Link to="nazat">
//         <button className="btn btn-danger">nazat</button>
//       </Link>

//       <Link to="/">
//         <button className="btn btn-danger">Home</button>
//       </Link>


//       <Routes>
//         <Route path="/" element={< Home />} />
//       </Routes>
//     </div>
//   )
// }

// export default App

///////////////////////////////////////////////////////////////////////////////
// src/
// ├── components/
// │   ├── GeneralForm.tsx
// │   ├── ExperienceForm.tsx
// │   ├── ProjectForm.tsx
// │   ├── EducationForm.tsx
// │   ├── SkillsForm.tsx
// │   ├── LanguageForm.tsx
// │   └── ResumeView.tsx
// │
// ├── pages/
// │   ├── Home.tsx
// │   └── Preview.tsx
// │
// ├── store/
// │   ├── store.ts
// │   └── resumeSlice.ts
///////////////////////////////////////////////////////////////////////////


// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Preview from "./pages/Preview";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/preview" element={<Preview />} />
//     </Routes>
//   );
// }

///////////////////////////////////////////////////////////////////////
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Preview from "./pages/Preview";
// import Pervie from "./Pervie";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="+" element={<Home />} />
//       <Route path="/" element={<Pervie />} />
//       <Route path="/preview" element={<Preview />} />
//     </Routes>
//   );
// } 


///////////////////////////////////////////////////////////////////////////////
// import React, { useEffect, useState } from "react";
// import "./App.css";

// type Car = {
//   id: number;
//   name: string;
//   price: number;
//   image: string;
//   rented: boolean;
// };

// export default function App() {
//   const [role, setRole] = useState<"user" | "admin">("user");

//   const [cars, setCars] = useState<Car[]>(() => {
//     const saved = localStorage.getItem("cars");
//     return saved
//       ? JSON.parse(saved)
//       : [
//           { id: 1, name: "BMW M5", price: 120, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e", rented: false },
//           { id: 2, name: "Mercedes AMG", price: 140, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8", rented: false },
//           { id: 3, name: "Audi RS7", price: 130, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6", rented: false },
//           { id: 4, name: "Lamborghini Huracan", price: 300, image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a", rented: false },
//           { id: 5, name: "Nissan GTR", price: 200, image: "https://images.unsplash.com/photo-1617814076668-7a9c6b4f2f6c", rented: false },
//           { id: 6, name: "Toyota Supra", price: 90, image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888", rented: false },
//           { id: 7, name: "Porsche 911", price: 220, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70", rented: false },
//           { id: 8, name: "Ferrari 488", price: 350, image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6", rented: false },
//           { id: 9, name: "Rolls Royce", price: 500, image: "https://images.unsplash.com/photo-1549924231-f129b911e442", rented: false },
//         ];
//   });

//   const [newCar, setNewCar] = useState({
//     name: "",
//     price: "",
//     image: "",
//   });

//   const [rentCar, setRentCar] = useState<Car | null>(null);

//   const [form, setForm] = useState({
//     name: "",
//     surname: "",
//     phone: "",
//     year: "",
//     from: "",
//     to: "",
//   });

//   useEffect(() => {
//     localStorage.setItem("cars", JSON.stringify(cars));
//   }, [cars]);

//   const addCar = () => {
//     if (!newCar.name || !newCar.price || !newCar.image) return;

//     setCars([
//       ...cars,
//       {
//         id: Date.now(),
//         name: newCar.name,
//         price: Number(newCar.price),
//         image: newCar.image,
//         rented: false,
//       },
//     ]);

//     setNewCar({ name: "", price: "", image: "" });
//   };

//   const deleteCar = (id: number) => {
//     setCars(cars.filter((c) => c.id !== id));
//   };

//   const confirmRent = () => {
//     if (!rentCar) return;

//     setCars(
//       cars.map((c) =>
//         c.id === rentCar.id ? { ...c, rented: true } : c
//       )
//     );

//     setRentCar(null);
//   };

//   const returnCar = (id: number) => {
//     setCars(
//       cars.map((c) =>
//         c.id === id ? { ...c, rented: false } : c
//       )
//     );
//   };

//   return (
//     <div className="app">

//       {/* HERO */}
//       <div className="hero">
//         <div className="hero-content">
//           <h1>🚗 Premium Car Rental</h1>
//           <p>Лучшие машины. Лучшие цены. Максимальный стиль.</p>
//           <button onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}>
//             Смотреть машины
//           </button>
//         </div>
//       </div>

//       {/* HEADER */}
//       <div className="header">
//         <h2>Car Rental</h2>

//         <div>
//           <button onClick={() => setRole("user")}>User</button>
//           <button onClick={() => setRole("admin")}>Admin</button>
//         </div>
//       </div>

//       {/* ADMIN */}
//       {role === "admin" && (
//         <div className="panel">
//           <h2>Admin Panel</h2>

//           <input placeholder="Car name" value={newCar.name}
//             onChange={(e) => setNewCar({ ...newCar, name: e.target.value })} />

//           <input placeholder="Price" value={newCar.price}
//             onChange={(e) => setNewCar({ ...newCar, price: e.target.value })} />

//           <input placeholder="Image URL" value={newCar.image}
//             onChange={(e) => setNewCar({ ...newCar, image: e.target.value })} />

//           <button onClick={addCar}>Add Car</button>

//           <p>Total: {cars.length}</p>
//           <p>Rented: {cars.filter(c => c.rented).length}</p>
//         </div>
//       )}

//       {/* CARS */}
//       <div className="grid">
//         {cars.map((car) => (
//           <div key={car.id} className="card">

//             <img src={car.image} />

//             <h3>{car.name}</h3>
//             <p>{car.price}$ / day</p>

//             {!car.rented ? (
//               <button className="rent" onClick={() => setRentCar(car)}>
//                 Rent
//               </button>
//             ) : (
//               <button className="return" onClick={() => returnCar(car.id)}>
//                 Return
//               </button>
//             )}

//             {role === "admin" && (
//               <button className="delete" onClick={() => deleteCar(car.id)}>
//                 Delete
//               </button>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* MODAL */}
//       {rentCar && (
//         <div className="modal">
//           <div className="box">

//             <h2>Rent {rentCar.name}</h2>

//             <input placeholder="Name" onChange={(e) =>
//               setForm({ ...form, name: e.target.value })} />

//             <input placeholder="Surname" onChange={(e) =>
//               setForm({ ...form, surname: e.target.value })} />

//             <input placeholder="Phone" onChange={(e) =>
//               setForm({ ...form, phone: e.target.value })} />

//             <input type="date" onChange={(e) =>
//               setForm({ ...form, from: e.target.value })} />

//             <input type="date" onChange={(e) =>
//               setForm({ ...form, to: e.target.value })} />

//             <button onClick={confirmRent}>Confirm</button>
//             <button onClick={() => setRentCar(null)}>Close</button>

//           </div>
//         </div>
//       )}

//     </div>
//   );
// }
//////////////////////////////////////////////////////////////////////////////////////
import React, { useEffect, useState } from "react";
import "./App.css";

type Car = {
  id: number;
  name: string;
  price: number;
  image: string;
  rented: boolean;
};

export default function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [role, setRole] = useState<"user" | "admin" | null>(null);

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const [cars, setCars] = useState<Car[]>(() => {
    const saved = localStorage.getItem("cars");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "BMW M5", price: 120, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e", rented: false },
          { id: 2, name: "Mercedes AMG", price: 140, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8", rented: false },
          { id: 3, name: "Audi RS7", price: 130, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6", rented: false },
          { id: 4, name: "Lamborghini", price: 300, image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a", rented: false },
          { id: 5, name: "GTR", price: 200, image: "https://images.unsplash.com/photo-1617814076668-7a9c6b4f2f6c", rented: false },
          { id: 6, name: "Supra", price: 90, image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888", rented: false },
        ];
  });

  const [rentCar, setRentCar] = useState<Car | null>(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    from: "",
    to: "",
  });

  useEffect(() => {
    localStorage.setItem("cars", JSON.stringify(cars));
  }, [cars]);

  const handleLogin = () => {
    if (login === "admin" && password === "123") {
      setRole("admin");
      setIsAuth(true);
    } else if (login === "user" && password === "123") {
      setRole("user");
      setIsAuth(true);
    } else {
      alert("Неверный логин");
    }
  };

  const confirmRent = () => {
    if (!rentCar) return;

    setCars(cars.map(c =>
      c.id === rentCar.id ? { ...c, rented: true } : c
    ));

    setRentCar(null);
  };

  const returnCar = (id: number) => {
    setCars(cars.map(c =>
      c.id === id ? { ...c, rented: false } : c
    ));
  };

  const deleteCar = (id: number) => {
    setCars(cars.filter(c => c.id !== id));
  };

  // 🔐 LOGIN SCREEN
  if (!isAuth) {
    return (
      <div className="login">
        <h1>Premium Rental</h1>

        <input placeholder="Login" onChange={e => setLogin(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>

        <p>admin / 123</p>
        <p>user / 123</p>
      </div>
    );
  }

  return (
    <div className="app">

      <div className="header">
        <h2>🚗 Premium Cars</h2>
        <span>{role}</span>
      </div>

      <div className="grid">
        {cars.map(car => (
          <div key={car.id} className="card">
            <img src={car.image} />
            <h3>{car.name}</h3>
            <p>${car.price}/day</p>

            {!car.rented ? (
              <button className="rent" onClick={() => setRentCar(car)}>
                Rent
              </button>
            ) : (
              <button className="return" onClick={() => returnCar(car.id)}>
                Return
              </button>
            )}

            {role === "admin" && (
              <button className="delete" onClick={() => deleteCar(car.id)}>
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {/* MODAL */}
      {rentCar && (
        <div className="modal">
          <div className="box">

            <h2>{rentCar.name}</h2>

            <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
            <input placeholder="Phone" onChange={e => setForm({...form, phone: e.target.value})} />

            <label>From</label>
            <input type="date" onChange={e => setForm({...form, from: e.target.value})} />

            <label>To</label>
            <input type="date" onChange={e => setForm({...form, to: e.target.value})} />

            <button onClick={confirmRent}>Confirm</button>
            <button className="close" onClick={() => setRentCar(null)}>Close</button>

          </div>
        </div>
      )}

    </div>
  );
}