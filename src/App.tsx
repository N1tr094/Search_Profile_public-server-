import { useEffect, useState } from 'react';
import Card from './Card';
import './App.css';
function App() {
  const [users, upusers] = useState([]);
  const [load, upload] = useState(true);
  const [error, uperror] = useState(null);
  const [searh, upseach] = useState(1);
  const [search, upsearch] = useState('');
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Не удалось загрузить данные');
        return res.json();
      })
      .then((data) => {
        upusers(data);
        upload(false);
      })
      .catch((err) => {
        uperror(err.message);
        upload(false);
      });
  }, []);

  if (load)
    return (
      <p>
        <input
          style={{ textAlign: 'center', resize: 'vertical' }}
          className="Search"
          value={search}
          onChange={(e) => upsearch(e.target.value)}
          placeholder="Введите айди пользователя (1-10)"
        />
        <button className="Search_button"></button>
        ⌛Загрузка...
      </p>
    );
  if (error) return <p> Ошибка {error}</p>;
  const searid = users.find((user) => user.id === searh);
  return (
    <div className="Field">
      <input
        style={{ textAlign: 'center', resize: 'vertical' }}
        className="Search"
        value={search}
        onChange={(e) => upsearch(e.target.value)}
        placeholder="Введите айди пользователя (1-10)"
      />
      <button
        className="Search_button"
        onClick={async () => {
          const id = Number(search);
          if (id < 1 || id > 10) {
            alert('Введите айди 1-10');
          } else {
            upload(true);
            uperror(null);
            try {
              const res = await fetch(
                `https://jsonplaceholder.typicode.com/users/${id}`
              );
              if (!res.ok) throw new Error('Пользователь не найден');
              const dt = await res.json();
              upseach(id);
            } catch (err) {
              uperror(err.message);
            } finally {
              upload(false);
            }
          }
        }}
      >
        🔍
      </button>
      <Card
        name={searid.name}
        city={searid.address.city}
        email={searid.email}
        username={searid.username}
        phone={searid.phone}
      />
    </div>
  );
}

export default App;
