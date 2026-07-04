import Link from "next/link"

const navbar = () => {
  return (
    <header>
        <nav>
            <Link href="/" className="logo">
            <img src={"/icons/logo.png"} alt="logo" height={24} width={24}/>
            <p>DevEvent</p>
            </Link>
            <ul>
                <Link href="/">Home</Link>
                <Link href="/">Event</Link>
                <Link href="/">Create Event</Link>

            </ul>
        </nav>
    </header>
  )
}

export default navbar