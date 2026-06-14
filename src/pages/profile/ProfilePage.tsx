import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Address } from '../../types';
import { ShieldCheck, Plus, Trash2, Heart, ClipboardList, MapPin, Settings, Mail, Phone, User as UserIcon } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { currentUser, login, register, updateProfile, logout } = useApp();
  const navigate = useNavigate();

  // Mode: 'login' | 'register'
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');

  // Address editing states
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<Address, 'id'>>({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      try {
        await login(email, password);
      } catch (err) {
        // Handled in Context Toasts
      }
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName && lastName && email && password && phone) {
      try {
        await register(firstName, lastName, email, password, phone);
      } catch (err) {
        // Handled in Context Toasts
      }
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    if (newAddress.street && newAddress.city && newAddress.state && newAddress.zipCode && newAddress.country) {
      const added: Address = {
        id: 'addr_' + Math.random().toString(36).substr(2, 9),
        ...newAddress,
      };

      const updatedAddresses = [...currentUser.addresses, added];
      await updateProfile(currentUser.firstName, currentUser.lastName, currentUser.phone, updatedAddresses);

      setIsAddingAddress(false);
      setNewAddress({ street: '', city: '', state: '', zipCode: '', country: '' });
    }
  };

  const handleRemoveAddress = async (id: string) => {
    if (!currentUser) return;
    const updatedAddresses = currentUser.addresses.filter((addr) => addr.id !== id);
    await updateProfile(currentUser.firstName, currentUser.lastName, currentUser.phone, updatedAddresses);
  };

  if (!currentUser) {
    // Elegant login / signup panels
    return (
      <div className="container pt-32 pb-24 flex items-center justify-center animate-fade min-h-[90vh]">
        <div className="bg-[#1E1E1E] border border-white/5 rounded-[16px] max-w-md w-full p-8 shadow-2xl space-y-6">
          <div className="text-center">
            <span className="text-[11px] tracking-[0.3em] text-[#D4AF37] uppercase block mb-2 font-semibold">Maison Luxe Vault</span>
            <h2 className="font-serif text-3xl uppercase tracking-wider text-white">
              {authMode === 'login' ? 'Client Access' : 'Create Profile'}
            </h2>
            <p className="text-[12px] text-white/45 mt-1 font-light leading-relaxed">
              {authMode === 'login'
                ? 'Sign in to access your personal curation and purchase history.'
                : 'Join our inner circle for global courier dispatches.'}
            </p>
          </div>

          {authMode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="client@luxury.com"
                />
              </div>
              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Password Hash</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="••••••••"
                />
              </div>

              <button type="submit" className="w-full btn btn-gold py-3.5 mt-2 text-[12px] font-bold tracking-widest">
                AUTHENTICATE DETAILS
              </button>

              <div className="text-center pt-2 text-[12px] text-white/50">
                <span>New to the Maison? </span>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className="text-[#D4AF37] underline hover:text-white"
                >
                  Create Registry
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">First Name</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="form-input"
                    placeholder="Victoria"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Last Name</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="form-input"
                    placeholder="Sterling"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="victoria@sterling.com"
                />
              </div>

              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Secure Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-input"
                  placeholder="+1 (555) 048-2839"
                />
              </div>

              <button type="submit" className="w-full btn btn-gold py-3.5 mt-2 text-[12px] font-bold tracking-widest">
                REGISTER PROFILE
              </button>

              <div className="text-center pt-2 text-[12px] text-white/50">
                <span>Already registered? </span>
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className="text-[#D4AF37] underline hover:text-white"
                >
                  Access Profile
                </button>
              </div>
            </form>
          )}

          <div className="flex items-center gap-2 text-white/40 text-[10px] border border-white/5 p-3 rounded-lg justify-center bg-white/[0.01]">
            <ShieldCheck size={14} className="text-[#D4AF37]" />
            <span>Secure 256-bit authentication protocol.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container pt-32 pb-24 animate-fade">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Column: Client contact metadata card */}
        <div className="lg:col-span-4 bg-[#1E1E1E] p-8 rounded-[16px] border border-white/5 shadow-md flex flex-col items-center text-center max-h-[70vh]">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#D4AF37] mb-6">
            <img src={currentUser.profileImage} alt="" className="w-full h-full object-cover" />
          </div>
          
          <h2 className="font-serif text-2xl text-white uppercase tracking-wide">
            {currentUser.firstName} {currentUser.lastName}
          </h2>
          <span className="text-[11px] text-[#D4AF37] tracking-widest uppercase font-semibold mt-1">
            Maison Client
          </span>

          <div className="w-full border-t border-white/5 mt-8 pt-8 space-y-4 text-left text-[13px] text-white/70">
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-[#D4AF37] flex-shrink-0" />
              <span className="truncate">{currentUser.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-[#D4AF37] flex-shrink-0" />
              <span>{currentUser.phone}</span>
            </div>
          </div>

          <div className="w-full mt-10 space-y-3">
            <button
              onClick={() => navigate('/orders')}
              className="w-full btn btn-primary py-3 text-[12px] flex items-center justify-center gap-2"
            >
              <ClipboardList size={14} />
              <span>Track Orders</span>
            </button>
            <button
              onClick={() => navigate('/wishlist')}
              className="w-full btn btn-secondary py-3 text-[12px] flex items-center justify-center gap-2"
            >
              <Heart size={14} />
              <span>My Wishlist</span>
            </button>
            <button
              onClick={logout}
              className="w-full text-center text-[12px] text-red-400 hover:text-red-300 underline font-medium block mt-6"
            >
              Logout from Profile
            </button>
          </div>
        </div>

        {/* Right Column: Address Cards grids */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <h3 className="font-serif text-xl text-white uppercase tracking-wider">
              Complimentary Dispatch Addresses
            </h3>
            {!isAddingAddress && (
              <button
                onClick={() => setIsAddingAddress(true)}
                className="text-[12px] text-[#D4AF37] hover:text-white flex items-center gap-1.5 font-semibold"
              >
                <Plus size={14} />
                <span>Add Address</span>
              </button>
            )}
          </div>

          {/* Add Address Form overlay */}
          {isAddingAddress && (
            <form onSubmit={handleAddAddress} className="bg-[#1E1E1E] p-6 rounded-[16px] border border-[#D4AF37]/25 space-y-4 animate-fade">
              <span className="text-[11px] tracking-wider text-white/50 uppercase block font-semibold">New Dispatch Card</span>
              
              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Street Address</label>
                <input
                  type="text"
                  required
                  value={newAddress.street}
                  onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                  className="form-input"
                  placeholder="30 Avenue Montaigne"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">City</label>
                  <input
                    type="text"
                    required
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="form-input"
                    placeholder="Paris"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">State / Region</label>
                  <input
                    type="text"
                    required
                    value={newAddress.state}
                    onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                    className="form-input"
                    placeholder="Île-de-France"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Postal Zip</label>
                  <input
                    type="text"
                    required
                    value={newAddress.zipCode}
                    onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
                    className="form-input"
                    placeholder="75008"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Country</label>
                <input
                  type="text"
                  required
                  value={newAddress.country}
                  onChange={(e) => setNewAddress({ ...newAddress, country: e.target.value })}
                  className="form-input"
                  placeholder="France"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingAddress(false)}
                  className="btn btn-secondary flex-1 py-2 text-[11px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-gold flex-1 py-2 text-[11px] font-bold tracking-widest"
                >
                  Save Dispatch Card
                </button>
              </div>
            </form>
          )}

          {/* Addresses list */}
          {currentUser.addresses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentUser.addresses.map((addr) => (
                <div key={addr.id} className="bg-[#1E1E1E] p-6 rounded-[16px] border border-white/5 flex flex-col justify-between hover:border-white/10 transition-all relative group">
                  <div className="text-[13px] text-white/70 leading-relaxed pr-8">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#D4AF37] font-semibold uppercase mb-2">
                      <MapPin size={12} />
                      <span>Registry Address</span>
                    </div>
                    <p className="font-semibold text-white">{currentUser.firstName} {currentUser.lastName}</p>
                    <p className="mt-1">{addr.street}</p>
                    <p>{addr.city}, {addr.state} {addr.zipCode}</p>
                    <p>{addr.country}</p>
                  </div>
                  
                  <button
                    onClick={() => handleRemoveAddress(addr.id)}
                    className="absolute top-4 right-4 text-white/40 hover:text-red-400 p-2.5 rounded-full hover:bg-white/[0.03] transition-all"
                    title="Remove Address"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-[#121212] rounded-[16px] border border-white/5 text-white/50 text-[13px]">
              <MapPin className="mx-auto text-white/20 mb-3" size={24} />
              <p>No dispatch addresses logged on profile.</p>
              <button
                onClick={() => setIsAddingAddress(true)}
                className="text-[#D4AF37] underline font-semibold hover:text-white mt-2 block mx-auto text-[12px]"
              >
                Add dispatch card now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
