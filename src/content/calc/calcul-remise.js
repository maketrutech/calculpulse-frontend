export default {
  tool: 'Remise',
  title: 'Calcul remise et soldes : calculer une réduction de prix',
  description: 'Calculez une remise, une réduction ou un prix soldé, le montant économisé et l’effet de deux baisses successives. Tableau −10 % à −70 % et formules.',
  h1: 'Calcul de remise, de soldes et de réduction',
  lede: 'Entrez le prix initial et le pourcentage de remise, puis une éventuelle remise supplémentaire : le prix final, l’économie réalisée et la remise totale équivalente apparaissent. Le même calcul de remise sert pour un calcul de soldes ou un calcul de réduction en caisse.',
  sections: [
    { h2: 'Calculer un prix après remise', paragraphs: ['Un prix remisé de t % s’obtient en multipliant le prix initial par (1 − t ÷ 100). Une veste à 120 € soldée à −30 % coûte 120 × 0,7 = 84 €, et l’économie vaut 36 €.', 'Pour un calcul mental, calculez d’abord 10 % (12 €), multipliez-le par le nombre de dizaines (3 × 12 = 36 €), puis retirez le résultat du prix. Le [[/calcul-pourcentage|calcul de pourcentage]] donne le même 10 % ou 30 % d’un montant, sans l’appliquer tout de suite au prix.'] },
    {
      h2: 'Tableau des soldes et réductions courantes',
      paragraphs: [
        'Les pourcentages ci-dessous donnent le prix à payer après une seule remise. −50 % divise le prix par deux ; −70 % laisse 30 % du prix initial. Pour un autre montant, multipliez le prix par le coefficient de la remise, ou saisissez-le dans le calculateur.',
      ],
      table: {
        caption: 'Prix soldé selon la remise et le prix de départ',
        headers: ['Remise', '50 €', '80 €', '100 €', '150 €'],
        rows: [
          ['−10 %', '45 €', '72 €', '90 €', '135 €'],
          ['−20 %', '40 €', '64 €', '80 €', '120 €'],
          ['−30 %', '35 €', '56 €', '70 €', '105 €'],
          ['−40 %', '30 €', '48 €', '60 €', '90 €'],
          ['−50 %', '25 €', '40 €', '50 €', '75 €'],
          ['−70 %', '15 €', '24 €', '30 €', '45 €'],
        ],
      },
    },
    { h2: 'Deux remises successives', paragraphs: ['Les soldes affichent souvent « −30 % puis −20 % supplémentaires en caisse ». Les deux remises ne s’additionnent pas : la seconde s’applique au prix déjà réduit. 120 € × 0,7 × 0,8 = 67,20 €. La remise totale vaut 44 %, et non 50 %.'], table: { caption: 'Remises successives et remise équivalente', headers: ['Remise 1', 'Remise 2', 'Remise totale'], rows: [['−10 %', '−10 %', '−19 %'], ['−20 %', '−10 %', '−28 %'], ['−30 %', '−20 %', '−44 %'], ['−40 %', '−20 %', '−52 %'], ['−50 %', '−20 %', '−60 %'], ['−50 %', '−50 %', '−75 %']] } },
    {
      h2: 'Vérifier une double démarque pendant les soldes',
      paragraphs: [
        'Une double démarque applique une seconde baisse sur un article déjà soldé. Le pourcentage annoncé en rayon porte alors souvent sur le prix déjà réduit, pas sur le prix d’origine. Relisez l’étiquette : le prix barré, le premier prix soldé et le prix en caisse doivent raconter la même histoire.',
        'Exemple : un article à 100 € passe à 70 € (−30 %). Une seconde démarque de −20 % donne 70 × 0,8 = 56 €, soit 44 % de réduction au total, pas 50 %. Comparez aussi le prix de référence au prix le plus bas pratiqué au cours des 30 jours précédant la promotion.',
      ],
    },
    { h2: 'Retrouver le pourcentage d’une réduction', paragraphs: ['Si une étiquette passe de 79 € à 59 €, la remise vaut (79 − 59) ÷ 79 × 100 = 25,3 %. C’est un [[/taux-d-evolution|taux d’évolution]] négatif. Méfiez-vous du prix de référence : il doit correspondre au prix le plus bas pratiqué au cours des 30 jours précédant la promotion.'] },
    { h2: 'Remise, rabais et ristourne', list: ['La remise est une réduction accordée sur le prix catalogue, souvent pour quantité ou fidélité.', 'Le rabais compense un défaut de qualité ou un retard de livraison.', 'La ristourne est versée a posteriori, sur un volume d’achats réalisé sur une période.', 'Pour un professionnel, ces réductions figurent sur la facture et diminuent la base de TVA : voir le [[/calcul-tva|calcul de TVA]]. Une remise change aussi la marge : le [[/calcul-marge|calcul de marge]] montre l’effet sur le taux de marque.'] },
  ],
  faqs: [
    { q: 'Comment faire un calcul de soldes ?', a: 'Multipliez le prix initial par (1 − remise ÷ 100). Un article à 80 € soldé à −30 % coûte 80 × 0,7 = 56 €. Le tableau de la page donne aussi −10 %, −20 %, −40 %, −50 % et −70 % sur 50 €, 80 €, 100 € et 150 €.' },
    { q: 'Comment faire un calcul de réduction en euros ?', a: 'Économie = prix × taux ÷ 100, puis prix soldé = prix − économie. Sur 150 € à −20 %, l’économie est 30 € et le prix à payer 120 €. C’est le même calcul de remise, appliqué au prix affiché.' },
    { q: 'Comment calculer 25 % de remise ?', a: 'Multipliez le prix par 0,75, ou divisez-le par 4 et retirez le résultat. 60 € − 25 % = 45 €.' },
    { q: 'Est-ce que −20 % puis −20 % font −40 % ?', a: 'Non, ils font −36 %, car 0,8 × 0,8 = 0,64.' },
    { q: 'Comment vérifier une double démarque ?', a: 'Appliquez la seconde baisse au prix déjà soldé. 100 € à −30 % donnent 70 € ; −20 % de plus donnent 56 €. La réduction totale est 44 %, pas 50 %.' },
    { q: 'L’ordre des remises successives compte-t-il ?', a: 'Non. La multiplication est commutative : −30 % puis −20 % donnent le même prix final que −20 % puis −30 %.' },
  ],
  related: ['calcul-pourcentage', 'calcul-marge', 'taux-d-evolution', 'calcul-augmentation'],
}
