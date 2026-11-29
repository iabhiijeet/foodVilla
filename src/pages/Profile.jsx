import { Link } from 'react-router-dom';

function Profile() {
  return (
    <div className="max-w-xl mx-auto py-4 text-left">
      <img
        src="/logo.webp"
        alt="Foodie logo"
        className="h-20 w-20 rounded-2xl shadow-md mb-6"
      />
      <h2 className="text-3xl font-black text-gray-800">Abhijeet Rao</h2>
      <p className="text-orange-500 font-bold mt-1">Full-Stack Developer & Creator of Foodie</p>
      <p className="text-gray-500 mt-4 leading-relaxed">
        I built Foodie to make discovering great food simple and fast. This app uses React,
        Vite and Tailwind CSS, and pulls live restaurant data so you can browse real menus
        and build your cart.
      </p>
      <div className="flex flex-wrap gap-3 mt-6">
        <span className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-bold">React</span>
        <span className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-bold">Vite</span>
        <span className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-bold">Tailwind CSS</span>
        <span className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-bold">React Router</span>
      </div>
      <Link to="/contact" className="inline-block mt-8 text-orange-500 font-bold hover:underline">
        Get in touch →
      </Link>
    </div>
  );
}

export default Profile;
