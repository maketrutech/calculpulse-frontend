export default {
  tool: 'NombreEnLettres',
  title: 'Chiffre en lettres : convertir un nombre ou un chèque',
  description: 'Convertissez un chiffre en lettres ou un nombre en toutes lettres, y compris un montant de chèque. Orthographe traditionnelle ou 1990, usages de France, Belgique et Suisse.',
  h1: 'Convertir un chiffre en lettres',
  lede: 'Saisissez un chiffre, un nombre ou un montant : l’écriture en toutes lettres s’affiche, en orthographe traditionnelle ou rectifiée, avec une version « euros et centimes » pour un chèque ou une facture.',
  sections: [
    {
      h2: 'Différence entre chiffre et nombre',
      paragraphs: [
        'Les chiffres sont les dix signes qui servent à écrire les quantités : 0, 1, 2, 3, 4, 5, 6, 7, 8 et 9. Un nombre est la quantité elle-même, écrite avec un ou plusieurs de ces chiffres. 7 est à la fois un chiffre et un nombre ; 42 est un nombre formé de deux chiffres, 4 et 2.',
        'Convertir un chiffre en lettres, c’est donc écrire 7 « sept », 0 « zéro » ou 9 « neuf ». Dès que la quantité dépasse 9, on convertit un nombre : 10 s’écrit « dix », 21 « vingt et un », 1 280 « mille deux cent quatre-vingts ». Le calculateur accepte les deux : un chiffre isolé comme un montant à plusieurs chiffres.',
        'Pour convertir un chiffre en lettres, ou un nombre plus long, on écrit la quantité en toutes lettres. Sur un chèque, c’est le montant que l’on écrit, pas chaque chiffre séparément : 80 € s’écrit « quatre-vingts euros », et non « huit zéro euros ».',
      ],
      table: {
        caption: 'Chiffre ou nombre, et écriture en lettres',
        headers: ['Écriture', 'Chiffre ou nombre', 'En lettres'],
        rows: [
          ['7', 'chiffre et nombre', 'sept'],
          ['0', 'chiffre et nombre', 'zéro'],
          ['10', 'nombre (deux chiffres)', 'dix'],
          ['21', 'nombre', 'vingt et un'],
          ['80', 'nombre', 'quatre-vingts'],
          ['100', 'nombre', 'cent'],
        ],
      },
    },
    { h2: 'Les règles des traits d’union', paragraphs: ['En orthographe traditionnelle, on met un trait d’union entre les dizaines et les unités inférieures à cent, sauf quand ils sont reliés par « et » : dix-sept, quarante-deux, vingt et un, soixante et onze. Les mots au-delà de cent ne prennent pas de trait d’union : cent deux, mille trois cent vingt-cinq.', 'Les rectifications orthographiques de 1990, recommandées par l’Académie française et en usage à l’école, simplifient la règle : tous les nombres composés sont reliés par des traits d’union, y compris autour de « et », de cent et de mille. On écrit donc vingt-et-un, deux-cent-trois, mille-trois-cent-vingt-cinq.'] },
    { h2: 'Accord de vingt et de cent', list: ['Vingt et cent prennent un « s » quand ils sont multipliés et terminent le nombre : quatre-vingts, deux cents, trois cents euros.', 'Ils restent invariables s’ils sont suivis d’un autre nombre : quatre-vingt-trois, deux cent cinq.', 'Ils restent invariables quand le nombre est ordinal : la page quatre-vingt, l’an deux cent.', 'Mille est toujours invariable : deux mille, trois mille euros.', 'Million et milliard sont des noms et s’accordent : deux millions, trois milliards.'] },
    {
      h2: 'Remplir un chèque ou une facture',
      paragraphs: [
        'Sur un chèque, le montant en lettres fait foi en cas de différence avec le montant en chiffres. Écrivez-le sans laisser d’espace, et tirez un trait après le dernier mot pour éviter tout ajout. Exemple : 1 280,50 € s’écrit « mille deux cent quatre-vingts euros et cinquante centimes ». Après million ou milliard, on écrit « d’euros » : un million d’euros.',
        'Sur une facture, le total en lettres n’est pas toujours obligatoire, mais il évite une lecture ambiguë du total en chiffres, surtout si le document circule entre la France, la Belgique et la Suisse. Reprenez la même orthographe que pour le chèque, et alignez le montant en lettres sur le total TTC réellement dû.',
      ],
      table: { caption: 'Exemples de montants en lettres', headers: ['Chiffres', 'Lettres (traditionnelle)'], rows: [['21', 'vingt et un'], ['71', 'soixante et onze'], ['80', 'quatre-vingts'], ['91', 'quatre-vingt-onze'], ['200', 'deux cents'], ['250', 'deux cent cinquante'], ['1 000', 'mille'], ['2 000 000', 'deux millions']] },
    },
    {
      h2: 'Pièges d’orthographe en France, Belgique et Suisse',
      paragraphs: [
        'Les erreurs les plus fréquentes portent sur le « s » de vingt et de cent, sur le « et » de 21, 31, 41, 51, 61 et 71, et sur les formes de 70, 80 et 90. En France, 70 s’écrit « soixante-dix », 80 « quatre-vingts » et 90 « quatre-vingt-dix ». En Belgique et en Suisse romande, on dit et on écrit souvent « septante » et « nonante » ; en Suisse, « huitante » s’entend dans certains cantons (Vaud, Valais, Fribourg), alors que Genève et d’autres régions restent plus proches de « quatre-vingts ».',
        'Le calculateur suit l’usage de France. Pour un chèque payable en Belgique ou en Suisse, vérifiez la forme attendue par la banque : « septante euros » et « nonante euros » y sont compris, alors qu’un chèque français s’écrit « soixante-dix » et « quatre-vingt-dix ». Autres pièges : « mille » ne prend jamais de s (deux mille), « cents » prend un s seulement s’il termine le nombre (deux cents, mais deux cent cinq), et « quatre-vingts » perd son s dès qu’un autre nombre suit (quatre-vingt-un).',
        'Pour une autre notation des nombres, avec I, V, X, L, C, D et M, voir les [[/chiffres-romains|chiffres romains]].',
      ],
      table: {
        caption: '70, 80 et 90 selon l’usage',
        headers: ['Nombre', 'France', 'Belgique', 'Suisse (formes courantes)'],
        rows: [
          ['70', 'soixante-dix', 'septante', 'septante'],
          ['80', 'quatre-vingts', 'quatre-vingts', 'huitante ou quatre-vingts'],
          ['90', 'quatre-vingt-dix', 'nonante', 'nonante'],
          ['71', 'soixante et onze', 'septante et un', 'septante et un'],
          ['81', 'quatre-vingt-un', 'quatre-vingt-un', 'huitante et un ou quatre-vingt-un'],
        ],
      },
    },
  ],
  faqs: [
    { q: 'Comment convertir un chiffre en lettres ?', a: 'Écrivez le nom du chiffre : 0 zéro, 1 un, 2 deux, 3 trois, 4 quatre, 5 cinq, 6 six, 7 sept, 8 huit, 9 neuf. Pour un nombre à plusieurs chiffres, comme 42, on écrit le nombre entier : quarante-deux.' },
    { q: 'Quelle est la différence entre un chiffre et un nombre ?', a: 'Un chiffre est l’un des dix signes de 0 à 9. Un nombre est la quantité écrite avec ces chiffres. 5 est un chiffre ; 15 est un nombre formé des chiffres 1 et 5.' },
    { q: 'Faut-il écrire vingt-et-un ou vingt et un ?', a: 'Les deux sont corrects. « Vingt et un » suit l’orthographe traditionnelle, « vingt-et-un » l’orthographe rectifiée de 1990.' },
    { q: 'Comment écrire 1 000 en lettres sur un chèque ?', a: '« Mille euros », sans « un » devant et sans « s ».' },
    { q: 'Peut-on écrire septante ou nonante sur un chèque ?', a: 'En Belgique et en Suisse, septante (70) et nonante (90) sont les formes usuelles. En France, on écrit soixante-dix et quatre-vingt-dix. Le calculateur produit l’usage de France.' },
    { q: 'Jusqu’à quel nombre fonctionne l’outil ?', a: 'Jusqu’à 999 999 999 999 (neuf cent quatre-vingt-dix-neuf milliards…), avec deux décimales pour les montants.' },
  ],
  related: ['chiffres-romains', 'calcul-tva', 'calcul-pourcentage', 'calcul-moyenne'],
}
