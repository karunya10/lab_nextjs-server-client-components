import Link from "next/link";

function Navbar() {
  return (
    <div className="flex justify-evenly items-center pt-10 ">
      <Link href="/">Home</Link>
      <Link href="/movies">Movies</Link>
      <Link href="/">Create Movie</Link>
    </div>
  );
}

export default Navbar;
