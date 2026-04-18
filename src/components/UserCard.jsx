function UserCard({ user }) {
  const { name, email, phone, location, picture } = user

  const fields = [
    { icon: '✉', label: 'Correo',    value: email },
    { icon: '📞', label: 'Teléfono', value: phone },
    { icon: '🌍', label: 'País',     value: location.country },
  ]

  return (
    <div className="user-card">
      <div className="avatar-wrap">
        <img
          src={picture.large}
          alt={`${name.first} ${name.last}`}
          className="user-avatar"
        />
      </div>

      <h2 className="user-name">{name.first} {name.last}</h2>

      <div className="user-info">
        {fields.map(({ icon, label, value }) => (
          <div className="info-row" key={label}>
            <span className="info-icon">{icon}</span>
            <div className="info-content">
              <span className="info-label">{label}</span>
              <span className="info-value">{value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserCard
