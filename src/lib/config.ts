/**
 * Réglages ponctuels du site (boutique, opérations temporaires).
 * Une seule source pour l'URL de la boutique : à utiliser partout.
 */

/** Boutique en ligne SumUp (mobilier, décoration, cadeaux). */
export const SHOP_URL = "https://la-casa-de-anna.sumupstore.com";

/**
 * Bandeau en haut du site — lancement de la boutique en ligne.
 * BANNER_END : date de fin (ISO, ex. "2027-01-31T23:59:00+01:00") ou null = affiché sans limite.
 * Changer BANNER_ID quand le message change : un visiteur qui avait fermé l'ancien bandeau voit le nouveau.
 */
export const BANNER_ID = "boutique-lancement";
export const BANNER_TEXT = "Nouveau · Notre boutique en ligne est ouverte — décoration & idées cadeaux";
export const BANNER_LINK = "Découvrir la boutique"; // la flèche animée est ajoutée par le bouton
export const BANNER_TEXT_MOBILE = "Nouveau · Notre boutique en ligne est ouverte";
export const BANNER_LINK_MOBILE = "Boutique";
export const BANNER_END: string | null = null;
