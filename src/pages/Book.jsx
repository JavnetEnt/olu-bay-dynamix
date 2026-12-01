import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Truck } from 'lucide-react';

const NIGERIAN_STATES = [
  'FCT - Abuja', 'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo',
  'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
  'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];

const BLOCK_SPECS = [
  '9-Inch Hollow Vibrated Block',
  '9-Inch Solid Heavy-Duty Block',
  '6-Inch Hollow Vibrated Block',
  '6-Inch Solid Block',
  'Interlocking Paving Stones / Kerbstones',
  'Mixed Sizes (9" & 6")'
];

export default function Book() {
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    destinationState: 'FCT - Abuja',
    cityOrSiteAddress: '',
    blockSpec: '9-Inch Hollow Vibrated Block',
    quantity: '',
    targetDate: '',
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isAbuja = formData.destinationState === 'FCT - Abuja';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to submit booking');

      window.location.href = data.whatsappUrl;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm"
      >
        {/* Dynamic Service Mode Badge */}
        <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3">
          {isAbuja ? (
            <>
              <Package className="w-4 h-4 text-amber-600" />
              <span>Abuja Direct Block Supply</span>
            </>
          ) : (
            <>
              <Truck className="w-4 h-4 text-amber-600" />
              <span>Interstate On-Site Machine Deployment</span>
            </>
          )}
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
          {isAbuja ? 'Order Vibrated Blocks in Abuja' : `Book Machine Deployment to ${formData.destinationState}`}
        </h1>

        <p className="text-slate-600 text-sm mb-6">
          {isAbuja
            ? 'Select your block size, quantity, and Abuja delivery location. Submitting sends your order straight to our Abuja yard on WhatsApp.'
            : 'For sites outside Abuja, we mobilize our block-molding machine and crew directly to your project site so you avoid interstate block breakage.'}
        </p>

        {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name / Company *</label>
              <input
                name="customerName"
                required
                value={formData.customerName}
                onChange={handleChange}
                placeholder="e.g., Engr. Musa / Apex Builders"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone / WhatsApp *</label>
              <input
                name="customerPhone"
                required
                value={formData.customerPhone}
                onChange={handleChange}
                placeholder="0803 000 0000"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Project State *</label>
              <select
                name="destinationState"
                value={formData.destinationState}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white font-medium"
              >
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {isAbuja ? 'Abuja District / Site Address *' : 'Town / Site Location *'}
              </label>
              <input
                name="cityOrSiteAddress"
                required
                value={formData.cityOrSiteAddress}
                onChange={handleChange}
                placeholder={isAbuja ? 'e.g., Gwarinpa, Lugbe, Kubwa, Guzape' : 'e.g., Lafia, Minna, Lokoja, Kaduna'}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Block Type & Size *</label>
              <select
                name="blockSpec"
                value={formData.blockSpec}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white"
              >
                {BLOCK_SPECS.map((spec) => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {isAbuja ? 'Number of Blocks Needed *' : 'Estimated Project Blocks *'}
              </label>
              <input
                type="number"
                name="quantity"
                required
                value={formData.quantity}
                onChange={handleChange}
                placeholder={isAbuja ? 'e.g., 1500' : 'e.g., 10000'}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {isAbuja ? 'Preferred Delivery Date' : 'Target Machine Mobilization Date'}
            </label>
            <input
              type="date"
              name="targetDate"
              value={formData.targetDate}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {isAbuja ? 'Delivery Notes (Optional)' : 'Site Readiness Notes (Optional)'}
            </label>
            <textarea
              name="notes"
              rows="3"
              value={formData.notes}
              onChange={handleChange}
              placeholder={
                isAbuja
                  ? 'e.g., Tipper access details, estate gate pass info, or landmark.'
                  : 'e.g., Let us know if water, sharp sand, and cement are already on site.'
              }
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-md transition cursor-pointer"
          >
            {loading
              ? 'Preparing WhatsApp Message...'
              : isAbuja
              ? 'Order Blocks via WhatsApp'
              : 'Request Machine Deployment via WhatsApp'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}