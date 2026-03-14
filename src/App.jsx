import React, { useState } from "react";
import "./App.css";

function App() {

  const products = [
    {
      id: 1,
      name: "Iphone 17",
      price: 1700,
      img: "https://storage.irshad.az/products/resized/2o3zzaKIp5tnfeA9hSB7WFS7dt7WJ24T8AhgWT56.png"
    },
    {
      id: 2,
      name: "Samsung S24",
      price: 1400,
      img: "https://assets.smartelectronics.az/Assets/cdn-cgi?path=7daf5236-0802-4312-98bc-6478bb7426fa.png"
    },
    {
      id: 3,
      name: "Macbook Pro",
      price: 2500,
      img: "https://www.w-t.az/storage/products/2023/11/OKJVAgvUjwU9Ud9BruEU9eZwubfJmh1ci6v4CpRm-full.jpg"
    },
    {
      id: 4,
      name: "Airpods Pro",
      price: 300,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp7sHEyouCX0foDXgSn9SaidQDKgJ2zQpd1w&s"
    },
    {
      id: 5,
      name: "Apple Watch",
      price: 500,
      img: "https://strgimgr.umico.az/img/product/280/013f7032-5585-4c39-8914-055afe064f47.jpeg"
    },
    {
      id: 6,
      name: "Ipad Pro",
      price: 1200,
      img: "https://cdn.dsmcdn.com/ty585/product/media/images/20221103/16/206710749/612266824/2/2_org_zoom.jpg"
    }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="container">
      <div className="kingbox">

        <div className="boxHead">
          {products.map((product) => (
            <div className="box" key={product.id}>
              <img src={product.img} alt=""/>
              <h2>{product.name}</h2>
              <h3>{product.price}$</h3>
              <button onClick={() => addToCart(product)}>Buy</button>
            </div>
          ))}
        </div>

        <div className="BoxBuy">
          <h1>Market Cart</h1>

          {cart.length === 0 ? (
            <p></p>
          ) : (
            cart.map((item, index) => (
              <div className="Buy" key={index}>
                <h3>{item.name}</h3>
                <p>{item.price}$</p>
              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default App;
