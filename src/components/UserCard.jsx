function UserCard({ user }) {
  const { name, email, phone, location, picture } = user

  return (
    <div className="user-card">
      <img src={picture.large} alt={`${name.first} ${name.last}`} className="user-avatar" />
      <h2 className="user-name">{name.first} {name.last}</h2>
      <div className="user-info">
        <div className="info-row">
          <span className="info-label">Correo</span>
          <span className="info-value">{email}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Teléfono</span>
          <span className="info-value">{phone}</span>
        </div>
        <div className="info-row">
          <span className="info-label">País</span>
          <span className="info-value">{location.country}</span>
        </div>
      </div>
    </div>
  )
}

export default UserCard
