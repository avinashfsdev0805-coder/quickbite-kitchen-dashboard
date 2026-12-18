
function Header({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <header className="kitchen-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </header>
  )
}

export default Header
