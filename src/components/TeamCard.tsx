type TeamCardProps = {
  name: string;
  role: string;
  image: string;
  game: string;
};

const TeamCard = ({ name, role, image, game }: TeamCardProps) => (
  <div className="card col-xs-12 col-sm-4 col-lg-3">
    <div className="card__inner">
      <img className="card__inner--image" src={image} alt={name} />
      <div className="card__inner--text">
        <h3>{name}</h3>
        <small>{role}</small>
        <div className="hide-on-mobile">
          <hr />
          <small className="text-center marg-bottom-1 semi-bold color__primary-light--text">
            Favorite Game
          </small>
          <small className="text-center marg-bottom-0">{game}</small>
        </div>
      </div>
    </div>
  </div>
);

export default TeamCard;
