import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-20">
    
      
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-white font-bold text-lg mb-2">OLU BAY DYNAMIX</h3>
          <p>
            Industrial block-molding production and nationwide mobile machine deployment headquartered in Abuja, FCT.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/about" className="hover:text-amber-400">About Our Abuja Hub</Link></li>
            <li><Link to="/fleet" className="hover:text-amber-400">Our Machine Fleet</Link></li>
            <li><Link to="/book" className="hover:text-amber-400">Book Interstate Deployment</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Headquarters & Dispatch</h4>
          <p>Abuja, Federal Capital Territory, Nigeria</p>
          <p className="mt-1">Deployments: FCT, Nasarawa, Niger, Kaduna, Kogi, Plateau & Nationwide</p>
        </div>
      </div>
      <div className="text-center text-xs py-4 border-t border-slate-900">
        © {new Date().getFullYear()} Olu Bay Dynamix. All rights reserved.
      </div>
    </footer>
  );
}