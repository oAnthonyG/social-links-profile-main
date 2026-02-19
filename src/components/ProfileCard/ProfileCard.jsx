
import './ProfileCard.css';

function ProfileCard({ user }) {

  return (
    <article>
      <div className="profile-card">
        <header className="profile-card-header">
          <img src={user.img} alt="Profile image" />
          <div className="profile-card-header-info">
            <h1>{user.nome}</h1>
            <p className='profile-card-header-info-location'>{user.location}</p>

            <p>{user.cargo}</p>
          </div>
          <SocialLinks socialLinks={user.socialLinks} />
        </header>
      </div>
    </article>
  )

}

function SocialLinks({ socialLinks }) {

  return (
    <nav className="social-links">
      <ul className="social-links-list">
        {socialLinks.map((link) => (
          <li key={link.label}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
          </li>
        ))}
      </ul>

    </nav>
  )
}

export default ProfileCard;