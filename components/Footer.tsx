export default function Footer() {
  return (
    <footer className="bg-casa-dark pt-20 pb-10 border-t border-white/10 text-white/70">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-2">
            <span className="font-serif text-3xl tracking-widest text-white mb-2 block">CASA</span>
            <span className="text-xs tracking-[0.2em] font-medium text-casa-gold uppercase mb-6 block">Interior Studio</span>
            <p className="font-light text-sm max-w-sm leading-relaxed">
              Ahmedabad&apos;s premier luxury interior design firm specializing in bespoke residential spaces and end-to-end turnkey solutions.
            </p>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4 font-light text-sm">
              <li>Prahlad Nagar, Ahmedabad,<br/>Gujarat 380015</li>
              <li><a href="tel:+919876543210" className="hover:text-casa-gold transition-colors">+91 98765 43210</a></li>
              <li><a href="mailto:hello@casastudio.in" className="hover:text-casa-gold transition-colors">hello@casastudio.in</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-widest mb-6">Socials</h4>
            <ul className="space-y-4 font-light text-sm">
              <li><a href="#" className="hover:text-casa-gold transition-colors block">Instagram</a></li>
              <li><a href="#" className="hover:text-casa-gold transition-colors block">Pinterest</a></li>
              <li><a href="#" className="hover:text-casa-gold transition-colors block">Facebook</a></li>
              <li><a href="#" className="hover:text-casa-gold transition-colors block">LinkedIn</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light">
          <p>&copy; {new Date().getFullYear()} CASA Interior Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
