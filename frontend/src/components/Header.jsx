export default function Header({ title, onMenuClick, actions, avatarUrl, avatarEmoji }) {
  const hasImage = avatarUrl && avatarUrl.length > 5

  return (
    <header className="app-header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick}>☰</button>
        {hasImage && (
          <div className="header-avatar">
            <img src={avatarUrl} alt="" className="avatar-img-header" />
          </div>
        )}
        <h1 className="header-title">{title}</h1>
      </div>
      {actions && <div className="header-actions">{actions}</div>}
    </header>
  )
}
