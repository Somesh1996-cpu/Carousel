import { useEffect, useState } from "react";
import styles from "./carousel.module.css";

const Carousel = () => {
  const data = [
    "https://media.istockphoto.com/id/184276818/photo/red-apple.jpg?s=612x612&w=0&k=20&c=NvO-bLsG0DJ_7Ii8SSVoKLurzjmV0Qi4eGfn6nW3l5w=",
    "https://media.istockphoto.com/id/185284489/photo/orange.jpg?s=612x612&w=0&k=20&c=m4EXknC74i2aYWCbjxbzZ6EtRaJkdSJNtekh4m1PspE=",
    "https://www.shutterstock.com/image-photo/fresh-alphonso-mango-fruit-green-600nw-2452114047.jpg",
    "https://media.istockphoto.com/id/172862474/photo/pineapple-a-ripe-fresh-fruit-food-whole-isolated-on-white.jpg?s=612x612&w=0&k=20&c=NIXw8LVGZ3doNXMn9st9nuyL8WFqPNC4VxPf8V4xf7w=",
    "https://www.shutterstock.com/image-photo/yellow-melon-cantaloupe-seeds-isolated-260nw-1986793880.jpg",
  ];
  const [imageIndex, setImageIndex] = useState(0);

  const handleNext = () => {
    imageIndex === data.length - 1
      ? setImageIndex(0)
      : setImageIndex(imageIndex + 1);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleNext();
    }, 5000);
    return () => {
      clearTimeout(timer);
    };
  }, [imageIndex]);

  return (
    <div id={styles.container}>
      <button
        onClick={() => {
          imageIndex === 0
            ? setImageIndex(data.length - 1)
            : setImageIndex(imageIndex - 1);
        }}
      >
        {" "}
        Previous
      </button>
      {data.map((url) => {
        <li key={url}>{url}</li>;
      })}
      <img src={data[imageIndex]} alt="apple" className={styles.fruitImage} />
      <button onClick={() => handleNext}>Next</button>
    </div>
  );
};

export default Carousel;
