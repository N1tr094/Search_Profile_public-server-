import './Card.css'
function Card({ name, city, email, username, phone }) {
  return (
    <div className="Card">
      <div className="Avatar">
        <img className='Photo' src="" alt="фото" />
      </div>
      <div className="Bio">
      <p className="Name_text">{name}</p>
      <div className='underava'>
      <div className='bio_ava'>
          <p className='phone'>{phone.slice(0, 14)}</p>
          <p>•</p>
          <p className="username"> @{username}</p>
        </div>
      </div>
        <p className="City">Живет в городе: {city}</p>
        <p className="email">Электронная почта: {email}</p>
      </div>
    </div>
  );
}
export default Card;
