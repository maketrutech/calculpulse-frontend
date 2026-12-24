export default {
  tool: 'Marge',
  title: 'Calcul marge : marge brute, marge nette et taux de marge',
  description: 'Calculez la marge brute, la marge nette, le taux de marge et le taux de marque. Formules, exemple en euros et calcul de marge en pourcentage.',
  h1: 'Calcul de marge : brute, nette et taux de marge',
  lede: 'Entrez un prix d’achat et un prix de vente hors taxes : la marge en euros, le taux de marge, le taux de marque et le coefficient s’affichent. Vous pouvez aussi partir d’un taux pour fixer un prix.',
  sections: [
    { h2: 'Marge, taux de marge et taux de marque', paragraphs: ['La marge commerciale est la différence entre le prix de vente HT et le coût d’achat HT. Un article acheté 40 € et vendu 60 € HT dégage 20 € de marge.', 'Le taux de marge rapporte cette marge au coût d’achat : 20 ÷ 40 × 100 = 50 %. Le taux de marque la rapporte au prix de vente : 20 ÷ 60 × 100 = 33,33 %. Les deux décrivent la même vente, mais avec une base différente ; le taux de marque est donc toujours plus faible que le taux de marge. Le [[/calcul-pourcentage|calcul de pourcentage]] pose la même division : part ÷ base × 100.'] },
    {
      h2: 'Marge brute, marge nette et taux de marge sur coût variable',
      paragraphs: [
        'La marge brute, en commerce, est la marge commerciale : ventes HT moins coût d’achat HT des marchandises vendues. Elle dit ce qu’il reste avant le loyer, les salaires et les autres charges. La marge nette retire encore ces charges : c’est le résultat, une fois tous les coûts payés. Une marge brute positive peut donc coexister avec une marge nette nulle ou négative.',
        'Le taux de marge sur coût variable sert au suivi d’activité. On calcule d’abord la marge sur coût variable : chiffre d’affaires HT moins charges variables (achats, commissions, emballages liés aux ventes). Le taux vaut ensuite marge sur coût variable ÷ chiffre d’affaires × 100. Il indique la part de chaque euro de vente qui contribue à couvrir les charges fixes.',
      ],
      table: {
        caption: 'Exemple en euros, hors taxes',
        headers: ['Indicateur', 'Formule', 'Exemple'],
        rows: [
          ['Marge brute', 'ventes HT − coût d’achat HT', '800 € − 480 € = 320 €'],
          ['Taux de marge', 'marge ÷ coût d’achat × 100', '320 ÷ 480 × 100 = 66,67 %'],
          ['Taux de marque', 'marge ÷ ventes × 100', '320 ÷ 800 × 100 = 40 %'],
          ['Marge nette', 'marge brute − autres charges', '320 € − 200 € = 120 €'],
          ['Marge sur coût variable', 'CA HT − charges variables', '800 € − 480 € = 320 €'],
          ['Taux de marge sur coût variable', 'MCV ÷ CA × 100', '320 ÷ 800 × 100 = 40 %'],
        ],
      },
    },
    {
      h2: 'Calcul de marge en pourcentage',
      paragraphs: [
        '« Calculer une marge en pourcentage » recouvre deux taux qu’il ne faut pas confondre. Le taux de marge divise la marge par le coût d’achat. Le taux de marque divise la même marge par le prix de vente. Sur l’article acheté 40 € et vendu 60 €, la marge de 20 € donne 50 % de taux de marge et 33,33 % de taux de marque.',
        'Pour passer de l’un à l’autre : taux de marque = taux de marge ÷ (1 + taux de marge), avec les taux en décimal. Un taux de marge de 50 % donne 0,50 ÷ 1,50 = 33,33 % de marque. Dans l’autre sens, taux de marge = taux de marque ÷ (1 − taux de marque) : 0,3333 ÷ 0,6667 ≈ 50 %.',
      ],
    },
    { h2: 'Le coefficient multiplicateur', paragraphs: ['Le coefficient est le rapport entre prix de vente et coût d’achat : 60 ÷ 40 = 1,5. Les commerçants l’utilisent pour étiqueter vite : un coefficient de 2 double le coût, soit un taux de marge de 100 % et un taux de marque de 50 %. Si le coefficient est appliqué au prix TTC, pensez à inclure la TVA : un coefficient HT de 2 avec 20 % de TVA donne un coefficient TTC de 2,4.'] },
    { h2: 'Fixer un prix de vente', list: ['À partir d’un taux de marge : prix = coût × (1 + taux ÷ 100). Coût 25 €, marge 60 % → 40 € HT.', 'À partir d’un taux de marque : prix = coût ÷ (1 − taux ÷ 100). Coût 25 €, marque 40 % → 41,67 € HT.', 'Le prix TTC s’obtient ensuite avec le [[/calcul-tva|calcul de TVA]].'] },
    { h2: 'Correspondance entre les taux', table: { caption: 'Taux de marge, taux de marque et coefficient', headers: ['Coefficient', 'Taux de marge', 'Taux de marque'], rows: [['1,2', '20 %', '16,67 %'], ['1,25', '25 %', '20 %'], ['1,5', '50 %', '33,33 %'], ['1,8', '80 %', '44,44 %'], ['2', '100 %', '50 %'], ['2,5', '150 %', '60 %'], ['3', '200 %', '66,67 %']] } },
    { h2: 'Marge brute et rentabilité', paragraphs: ['La marge commerciale ne mesure pas le bénéfice : il faut encore payer le loyer, les salaires, la publicité, les frais bancaires et les impôts. Une activité peut afficher 50 % de taux de marque et perdre de l’argent si ses volumes sont trop faibles. Pour mesurer l’effet d’une promotion sur votre marge, combinez ce calcul avec celui de la [[/calcul-remise|remise]].'] },
  ],
  faqs: [
    { q: 'Comment faire un calcul de marge ?', a: 'Marge = prix de vente HT − coût d’achat HT. Un article acheté 40 € et vendu 60 € HT dégage 20 € de marge. Le calculateur affiche aussi le taux de marge, le taux de marque et le coefficient.' },
    { q: 'Comment calculer le taux de marge ?', a: 'Taux de marge = marge ÷ coût d’achat × 100. Avec 20 € de marge sur un achat de 40 € : 20 ÷ 40 × 100 = 50 %.' },
    { q: 'Comment calculer la marge brute et la marge nette ?', a: 'La marge brute commerciale vaut ventes HT − coût d’achat HT. La marge nette retire encore les autres charges. Sur 800 € de ventes, 480 € d’achats et 200 € de charges, la marge brute est 320 € et la marge nette 120 €.' },
    { q: 'Comment calculer le taux de marge sur coût variable ?', a: 'Marge sur coût variable = chiffre d’affaires HT − charges variables. Taux = cette marge ÷ chiffre d’affaires × 100. Avec 800 € de CA et 480 € de charges variables, le taux vaut 40 %.' },
    { q: 'Quelle différence entre taux de marge et taux de marque ?', a: 'Le taux de marge rapporte la marge au coût d’achat. Le taux de marque la rapporte au prix de vente. Pour 20 € de marge sur un achat de 40 € et une vente de 60 € : 50 % de marge et 33,33 % de marque.' },
    { q: 'Comment passer du taux de marge au taux de marque ?', a: 'Taux de marque = taux de marge ÷ (1 + taux de marge). Avec 50 % de marge : 0,5 ÷ 1,5 = 33,33 % de marque.' },
    { q: 'La marge se calcule-t-elle en HT ou en TTC ?', a: 'En HT. La TVA n’appartient pas à l’entreprise ; l’inclure gonflerait artificiellement la marge. Pour passer du HT au TTC, utilisez le [[/calcul-tva|calcul de TVA]].' },
    { q: 'Qu’est-ce qu’un bon taux de marge ?', a: 'Il varie beaucoup selon le secteur : une grande surface alimentaire vit avec un taux de marque de 20 à 30 %, quand la bijouterie ou l’optique dépassent souvent 60 %.' },
  ],
  related: ['calcul-tva', 'calcul-pourcentage', 'calcul-remise', 'calcul-augmentation'],
}
