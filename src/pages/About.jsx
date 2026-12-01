import { MapPin, Wrench, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
        About Olu Bay Dynamix
      </h1>
      <p className="text-lg text-slate-600 mb-10">
        Based in Abuja, FCT, Olu Bay Dynamix is a premier concrete block manufacturing and mobile machinery deployment company serving estate developers, civil contractors, and government infrastructure projects across Nigeria.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <MapPin className="w-8 h-8 text-amber-600 mb-3" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Strategic Abuja Base</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Operating out of the Federal Capital Territory puts our yard at the logistical crossroads of Nigeria. Whether your site is in Gwarinpa, Kubwa, Nasarawa, Kaduna, Kogi, or further south, our flatbed mobilization team dispatches directly from our Abuja hub.
          </p>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <Wrench className="w-8 h-8 text-amber-600 mb-3" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">How Interstate Mobilization Works</h3>
          <ul className="text-slate-600 text-sm space-y-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>1. Site & Volume Assessment:</strong> Submit your state, block size, and target volume online.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>2. Haulage & Setup Quote:</strong> Confirm transport distance from Abuja and power setup (Diesel vs. 3-Phase).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>3. On-Site Production:</strong> Our machine and crew arrive, calibrate molds, and begin high-density output.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}