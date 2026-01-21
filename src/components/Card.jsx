export default function Card({ image, thedate, thetitle, link }) {
  return (
    <a href={link}>
      <div className="card">
        <img src={image} />
        <span>
          {thedate}
        </span>
        <p>
          {thetitle}
        </p>
      </div>
    </a>
  );
}
