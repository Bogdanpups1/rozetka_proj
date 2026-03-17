import React from "react";
import "./Card.css";

export function CardList() {
  const products = [
    {
      id: 1,
      isPromo: true,
      brand: "acer",
      cpu: "Intel® Core™ i3",
      ram: "16GB RAM",
      storageType: "SSD",
      storageSize: "512GB",
      model: "Aspire Lite 15",
      description:
        'Ноябрь Акер Aspire Lite AL15-33P-36Y4 (NX.DDPEU.001) Light Silver / 15.6" IPS Full...',
      oldPrice: "25 999",
      newPrice: "19 999",
      shipping: "Готово до відправки",
    },
    {
      id: 2,
      isPromo: false,
      brand: "hp",
      cpu: "Intel® Core™ i5",
      ram: "8GB RAM",
      storageType: "SSD",
      storageSize: "256GB",
      model: "Pavilion 15",
      description:
        'HP Pavilion 15-eg1234UR (6A7Z5EA) Natural Silver / 15.6" FHD...',
      oldPrice: null,
      newPrice: "22 499",
      shipping: "Готово до відправки",
    },
    {
      id: 3,
      isPromo: true,
      brand: "lenovo",
      cpu: "AMD Ryzen™ 5",
      ram: "16GB RAM",
      storageType: "SSD",
      storageSize: "512GB",
      model: "IdeaPad 5",
      description:
        'Lenovo IdeaPad 5 Pro 16ARH7 (82SN00CKRA) Storm Grey / 16" WQXGA...',
      oldPrice: "32 999",
      newPrice: "27 999",
      shipping: "Очікується надходження",
    },
    {
      id: 4,
      isPromo: false,
      brand: "asus",
      cpu: "Intel® Core™ i7",
      ram: "16GB RAM",
      storageType: "SSD",
      storageSize: "1TB",
      model: "VivoBook 15",
      description:
        'ASUS VivoBook 15 X1504ZA-NJ007 (90NB1061-M00370) Transparent Silver...',
      oldPrice: null,
      newPrice: "29 999",
      shipping: "Готово до відправки",
    },
    {
      id: 5,
      isPromo: true,
      brand: "dell",
      cpu: "Intel® Core™ i5",
      ram: "8GB RAM",
      storageType: "SSD",
      storageSize: "512GB",
      model: "Inspiron 15",
      description:
        'Dell Inspiron 15 3520 (I3520-5370BLK) Carbon Black / 15.6" FHD...',
      oldPrice: "21 999",
      newPrice: "18 499",
      shipping: "Готово до відправки",
    },
  ];

  function Card({ product }) {
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const handleSignUp = () => {
    setIsSubscribed(true);
  };

  return (
    <div className="card">
      {product.isPromo && <span className="promo-badge">АКЦИЯ</span>}
      <div className="brand">{product.brand}</div>
      <div className="specs">
        <div>{product.cpu}</div>
        <div>{product.ram}</div>
        <div>{product.storageType}</div>
        <div>{product.storageSize}</div>
      </div>
      <div className="model">{product.model}</div>
      <div className="description">{product.description}</div>
      <div className="prices">
        {product.oldPrice && (
          <span className="old-price">{product.oldPrice} ₴</span>
        )}
        <span className="new-price">{product.newPrice} ₴</span>
      </div>
      <div className="shipping">{product.shipping}</div>
      <div className="bonus">+{product.bonus} бонусних ₴</div>
      <button
        className={isSubscribed ? "subscribed" : ""}
        onClick={handleSignUp}
      >
        {isSubscribed ? "Sucsess" : "Sign up"}
      </button>
    </div>
  );
}

  return (
    <div className="card-list">
      {products.map((product) => (
        <Card key={product.id} product={product} />
      ))}
    </div>
  );
}
