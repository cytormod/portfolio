import Painting from './Painting';

export default function Hero({ art, light, position, title, small, children }) {
  return (
    <header className={small ? 'hero small' : 'hero'}>
      <Painting src={art} light={light} position={position} />
      <div className="say">
        <h1>{title}</h1>
        {children}
      </div>
    </header>
  );
}
