import React from "react";
import styles from "./Card.module.css";
const Card = (props) => {
  const conditionImageMap = {
    Clear: "https://images.unsplash.com/photo-1605371893234-db5e7b01aad2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c3VubnklMjB3ZWF0aGVyfGVufDB8fDB8fHww",
    Clouds: "https://images.unsplash.com/photo-1768236872594-53abf5cd156a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2xvdWRzJTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D",
    Rain: "https://images.unsplash.com/photo-1721504314427-7151c1b6b371?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFJhaW53ZWF0aGVyfGVufDB8fDB8fHww",
    Drizzle: "https://plus.unsplash.com/premium_photo-1666726664307-707a74015ca4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RHJpenpsZSUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D",
    Thunderstorm: "https://plus.unsplash.com/premium_photo-1727536204854-209a698cd508?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    Snow: "https://images.unsplash.com/photo-1610898564097-e28bd69740a4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c25vd3dlYXRoZXJ8ZW58MHx8MHx8fDA%3D",
    Mist: "https://images.unsplash.com/photo-1628534262701-0ada95e46152?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWlzdCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D",
    Haze: "https://media.istockphoto.com/id/2193916242/photo/misty-foggy-colorful-sunset-over-central-south-mumbai-where-tall-high-rises-and-towers-are.webp?a=1&b=1&s=612x612&w=0&k=20&c=f8_R9vxIr5FaIWBIyJYNdZNpd9p0jEXJwb1pJeyJvGI=",
    Fog: "https://plus.unsplash.com/premium_photo-1709310749333-c0946ce78a66?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    Smoke: "https://images.unsplash.com/photo-1770580977813-c87386b9dc37?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21va2UlMjB3ZWF0aGVyfGVufDB8fDB8fHww",
    Dust: "https://plus.unsplash.com/premium_photo-1688440364358-ae74248ead8b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGR1c3QlMjB3ZWF0aGVyfGVufDB8fDB8fHww",
    Sand: "https://images.unsplash.com/photo-1613451411906-8a16ffd17cc8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2FuZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D",
    Ash: "https://media.istockphoto.com/id/998287586/photo/burning-red-hot-sparks-fly-away-from-large-fire-in-the-night-sky.webp?a=1&b=1&s=612x612&w=0&k=20&c=vyzDBnm-nXBGKZVilnZmCDype6vFX7f32rjjaiZuT78=",
    Squall: "https://images.unsplash.com/photo-1730333599108-fcce900081db?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    Tornado: "https://images.unsplash.com/photo-1695605117745-ae4e5d85dfb3?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  };
  const imgSrc = conditionImageMap[props.conditions] || "default.jpg";

  return (
    <div className={styles.parent}>
      {props.error && (
        <p style={{ color: "red", fontWeight: "bold" }}>{props.error}</p>
      )}

      <div className={styles.CityName}>
        <h2>{props.city}</h2>
      </div>
      <div className={styles.middle}>
        <img src={imgSrc} />
        <div className={styles.midData}>
          <div>{props.temp}</div>
          <div>{props.conditions}</div>
        </div>
      </div>
      <div className={styles.bottom}>
        <h4>Humidity:{props.humidity}</h4>
        <h4>Wind: {props.wind}</h4>
        <h4>Feels Like: {props.feels_like}</h4>
      </div>
    </div>
  );
};

export default Card;
