const { Op } = require('sequelize');
const { Utilisateur, Abonnement, Boutique } = require('../models'); // adapter le chemin

function includeVendeurActif(limitDate = new Date()) {
  return {
    model: Utilisateur,
    as: 'vendeur',
    attributes: ['id', 'nom', 'prenom', 'telephone', 'statut'],
    required: true,
    where: { statut: 'actif' },
    // Boutique du vendeur (pour afficher le NOM de la boutique côté client).
    include: [
      {
        model: Boutique,
        as: 'boutiques',
        attributes: ['id', 'nom', 'localisation', 'logo'],
        required: false,
      },
    ],
  };
}

module.exports = includeVendeurActif;