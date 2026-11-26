/* Profile AmiCare w mediach społecznościowych. Jedno źródło dla nagłówka,
   strony kontaktu i sameAs w danych strukturalnych. */
export const SOCIAL = {
  facebook: 'https://www.facebook.com/profile.php?id=100063902769454',
  instagram: 'https://www.instagram.com/amicare.centrum.medyczne/',
  tiktok: 'https://www.tiktok.com/@amicare.lodz',
} as const;

export const SOCIAL_SAME_AS = [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.tiktok];
