import { Link } from "react-router";
import "./collections.css";
import { useEffect, useState } from "react";

interface Date {
  id: number;
  category: string;
  image: string;
  name: string;
  rating: number;
}

function Values() {
  const [data, setData] = useState<Date[]>();
  const [topFive, setTopFive] = useState<Date[]>();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const getData = async () => {
      const url = window.location.pathname;
      const response = await fetch(`http://localhost:3000${url}`, {
        method: "GET",
      });
      const data = await response.json();
      setData(data);
    };
    getData();
  }, [window.location.pathname]);

  const topFiveHandler = () => {
    setShow(true);
    const sortingValue = data;
    sortingValue?.sort((a, b) => b.rating - a.rating);
    let top = [];
    if (sortingValue!.length >= 5) {
      for (var i = 0; i < 5; i++) {
        top.push(sortingValue![i]);
      }
      setTopFive(top);
    }else{
      setShow(false)
    }
  };
  const showAll = () => {
    setShow(false);
  };

  const delHandler = async(id:number)=>{
    const filteredElements = data?.filter((value) => value.id !== id)
    setData(filteredElements)
    const response = await fetch(`http://localhost:3000/values/${id}`,{
      method:"GET",
    })
    const value = await response.json()
  }

  return (
    <main className="collection-container">
      <div className="info">
        <h2>Movie ranking</h2>
      </div>
      <div className="categories">
        <button onClick={topFiveHandler}>Топ 5</button>
        <button onClick={showAll}>Все</button>
        <Link to="/create">Добавить</Link>
      </div>
      <section className="movies">
        {(!show ? data : topFive)?.map((value, index) => (
          <div key={value.id} className="movie-container">
            <div className="index">
              <h1>{index + 1}</h1>
            </div>
            <div className="movie-image">
              <img src={value.image} />
            </div>
            <div className="movie-text">
              <h2>{value.name}</h2>
            </div>
            <div className="movie-rating">
              <h2>{value.rating} / 10</h2>
            </div>
            <div>
            <button className="del-btn" onClick={() => delHandler(value.id)}>Удалить</button>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Values;
