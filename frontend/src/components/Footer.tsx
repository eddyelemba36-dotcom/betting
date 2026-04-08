import React from 'react';
import { 
  Facebook as FacebookIcon, 
  Twitter as TwitterIcon, 
  Instagram as InstagramIcon, 
  Youtube as YoutubeIcon, 
  Shield as ShieldIcon, 
  Lock as LockIcon, 
  HelpCircle as HelpCircleIcon 
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-dark border-t border-gray-700 mt-8">
      <div className="container mx-auto px-4 py-8">
        {/* Section principale */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* À propos */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">DYBET</h3>
            <p className="text-gray-400 text-sm mb-4">
              Plateforme de paris sportifs professionnelle offrant les meilleures cotes et une expérience utilisateur exceptionnelle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FacebookIcon size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <TwitterIcon size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <InstagramIcon size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <YoutubeIcon size={20} />
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Paris Sportifs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">En Direct</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Promotions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Comment parier</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Résultats</a></li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Informations légales</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center space-x-1">
                <ShieldIcon size={14} />
                <span>Conditions générales</span>
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center space-x-1">
                <LockIcon size={14} />
                <span>Politique de confidentialité</span>
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Jeu responsable</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Règles des paris</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center space-x-1">
                <HelpCircleIcon size={14} />
                <span>Centre d'aide</span>
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Contactez-nous</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Live Chat</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Statut du service</a></li>
            </ul>
            
            <div className="mt-4 p-3 bg-gray-800/50 rounded-lg">
              <div className="text-xs text-gray-400 mb-1">Support 24/7</div>
              <div className="text-white font-medium">+243 000 000 000</div>
              <div className="text-xs text-gray-400 mt-1">support@dybet.com</div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2026 DYBET. Tous droits réservés.
            </div>
            
            <div className="flex flex-wrap gap-4">
              <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" className="h-8" />
              <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" className="h-8" />
              <img src="https://img.icons8.com/color/48/000000/paypal.png" alt="PayPal" className="h-8" />
              <img src="https://img.icons8.com/color/48/000000/mobile-payment.png" alt="Mobile Money" className="h-8" />
            </div>
          </div>
        </div>

        {/* Avertissement */}
        <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-700/30 rounded-lg">
          <div className="flex items-start space-x-3">
            <div className="text-yellow-400 mt-0.5">⚠️</div>
            <div className="text-sm text-yellow-200">
              <p className="font-semibold mb-1">Jouez de manière responsable</p>
              <p className="text-yellow-300/80">
                Les paris sportifs doivent rester un divertissement. Ne jouez que ce que vous pouvez vous permettre de perdre.
                Si vous pensez avoir un problème avec le jeu, contactez notre service d'aide au jeu responsable.
              </p>
              <p className="mt-2 text-xs text-yellow-300/60">
                Âge minimum requis : 18 ans. Les paris peuvent créer une dépendance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;