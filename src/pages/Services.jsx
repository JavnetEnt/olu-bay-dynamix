import { Link } from 'react-router-dom';
import { PackageCheck, Truck, CheckCircle2 } from 'lucide-react';

export default function Services() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">Our Services</h1>
      <p className="text-slate-600 mb-10">
        Whether your project is inside the FCT or in another Nigerian state, Olu Bay Dynamix supplies high-density vibrated blocks without transit loss.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Service 1: Abuja Block Supply */}
        <div className="border border-slate-200 rounded-xl p-7 flex flex-col justify-between bg-white shadow-sm">
          <div>
            <PackageCheck className="w-9 h-9 text-amber-600 mb-4" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">For Abuja (FCT) Sites</span>
            <h2 className="text-2xl font-bold text-slate-900 mt-1 mb-3">Direct Block Supply & Delivery</h2>
            <p className="text-sm text-slate-600 mb-4">
              Order cured, machine-vibrated 6-inch and 9-inch hollow or solid blocks produced at our Abuja yard and delivered straight to your site.
            </p>
            <ul className="text-sm text-slate-700 space-y-2 mb-6">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-600" /> 9" & 6" Hollow and Solid Vibrated Blocks</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-600" /> Interlocking Paving Stones & Kerbstones</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-600" /> Fast tipper dispatch across all Abuja districts</li>
            </ul>
          </div>
          <Link
            to="/book"
            className="block text-center bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-semibold py-3 rounded-md transition"
          >
            Order Blocks in Abuja
          </Link>
        </div>

        {/* Service 2: Interstate Machine Deployment */}
        <div className="border border-slate-200 rounded-xl p-7 flex flex-col justify-between bg-slate-900 text-white shadow-sm">
          <div>
            <Truck className="w-9 h-9 text-amber-400 mb-4" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">For Other Nigerian States</span>
            <h2 className="text-2xl font-bold mt-1 mb-3">Interstate Machine Deployment</h2>
            <p className="text-sm text-slate-300 mb-4">
              Building outside Abuja? Instead of risking broken blocks on long highways, we mobilize our production machine and operators directly to your site.
            </p>
            <ul className="text-sm text-slate-200 space-y-2 mb-6">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> On-site mass block molding anywhere in Nigeria</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Experienced operators & technical setup included</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Zero long-distance block breakage</li>
            </ul>
          </div>
          <Link
            to="/book"
            className="block text-center bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-md transition"
          >
            Book Interstate Deployment
          </Link>
        </div>
      </div>
    </div>
  );
}