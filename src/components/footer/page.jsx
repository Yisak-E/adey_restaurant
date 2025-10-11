export default function Footer() {
  return (
    <footer className="bg-yellow-800 text-white py-6 px-4 mt-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="text-center md:text-left">
          <h2 className="text-lg font-bold">Adey Restaurant</h2>
          <p className="text-sm">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <div className="flex space-x-6">
          <a href="/about" className="hover:text-yellow-300">About</a>
          <a href="/contact" className="hover:text-yellow-300">Contact</a>
          <a href="/reservation" className="hover:text-yellow-300">Reservation</a>
        </div>
      </div>
    </footer>
  );
}