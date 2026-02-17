import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import IMG from "../../assets/h1.png"
import IMG1 from "../../assets/h2.png"
import IMG2 from "../../assets/h3.png"
import "./home.css"

function Home() {
  return (
    <div>
        <Navbar/>
        <img src={IMG} className='m1' alt='logo'/>
        <p>Be sure You can do it !</p>
        <img src={IMG1} className='m1' alt='logo'/>
        <h2>• Edito</h2>
        <div className='f1'>
         <p>Depuis sa conception littérale, le sport, provenant du vieux Français « Desport », et, déjà mentionné par l’Académie française en 1878 regroupant plusieurs disciplines, comme les courses de chevaux, l’escrime, la pêche, la chasse, etc. qui tire ses origines bien avant la Grèce antique, que ce soit chez les aztèques, les romains ou les perses pour leurs activités physiques, il a su traverser les différents évènements de l’histoire de notre monde.
Le sport s’est ainsi imposé au fil du temps et grandir et se métamorphoser avec lui, par la création de différentes disciplines venues s’imposer, tant sur le plan de la pratique que sa philosophie de partage, bien que celle-ci n’a pas créé tous les leviers susceptibles pour faire valoir et préserver l’éthique de l’essence  sportive.
Et, force est de constater même depuis l’ère de l’olympisme jusqu’à aujourd’hui, et au-delà de la quête des victoires sportives les rivalités ont dépassé de manière sournoise la sphère sportive en raison des enjeux culturels et géopolitiques, venus influencés fortement et au fur et à mesure toute son organisation et ce, à l’échelle systémique mondiale faisant même abstraction de l’amitié, le respect et le dépassement de soi, ancrées dans les valeurs de l’excellence. 

Ainsi s’y observent les questions liées aux discriminations des minorités ou encore celles de l’égalité entre les hommes et les femmes. 

D’ailleurs, même Pierre de Coubertin en faisait avec regret lui-même le triste constat, reconnaissant que les Jeux Olympiques sont destinés à “épouser la vie du monde
</p>
<img src={IMG2}  alt='logo'/>
        </div>
    <h2>•	Pourquoi nous ?</h2>
    <p>Derrière chaque organisation, il y a avant tout des hommes autour de ses fondateurs réunis avec des valeurs fortes pour construire une histoire et la partager. En tant que fondateur, et issu d’un parcours de vie atypique, partagé entre le sport, le travail et les études, et ce, dés ma tendre enfance, bercée par une éducation saine où la résilience et la persévérance avec le sentiment du devoir accompli ont forgé mon existence et mon être.
Fort de ces acquis, pour avoir évolué à haut niveau dans le football avec un parcours inachevé, pour des diverses raisons familiales, j’ai su utiliser à bon escient cette force intérieure pour réussir mes études et prolonger mon parcours professionnel à travers les différentes fonctions occupées à l’international, dans des métiers transverses, du contrôle de gestion, suivi juridique, et de management dans le domaine commercial, marketing et RH, pour finir consultant.
Toujours passionné par le sport, c’est en 2011 que Sport Global Management & Performance SGM&PTM    a été crée afin d’apporter sa pierre à l’édifice en tant que structure indépendante, par des solutions innovantes et pragmatiques destinées à tous les sportifs évoluant ou pas dans des structures sportives, et répondre de manière efficace à chacun des besoins, avec une particularité parfaitement singulière, de construire un plan de carrière et de vie à chaque sportif et d’ouvrir de nouveaux horizons.
De même, de pouvoir accompagner parallèlement les clubs sportifs amateurs et professionnels dans leurs plans de développement depuis la conduite du changement propre à leur essence même comme éléments constitutifs et invariables de leur raison d’être.
</p>
<h2>•	Notre philosophie</h2>
<p>Passion et engagement sont les maîtres mots qui guident nos actions de tous les jours pour nous permettre de contribuer par nos savoirs faire sans cesse renouvelés et garantir une excellence unique  en faisant de notre culture professionnelle et sportive le moteur de la créativité.
Fidèle à cette ambition, au cœur de toutes nos préoccupations, nous savons créer toute l’alchimie pour donner vie à cette créativité autour des solutions que nous apportons à nos clients. 
Cette alchimie est guidée par un vrai sens de l’empathie animée par une vraie solidarité de la part de toutes nos équipes et partenaires, et ce, en toutes circonstances.
</p>
<h2>•	Notre vision</h2>
<p>Convaincus que les prochaines décennies, offrirons de nouveaux horizons dans nos sociétés, où l’avenir se décide et se construit aujourd’hui, afin de permettre à tout un chacun de trouver sa place dans une économie globalisée, grâce à une volonté partagée d’acteurs impliqués dans ce processus d’accompagnement.
C’est pourquoi Sport Global Management & Performance SGM&PTM, a choisi de mettre ses compétences et son savoir-faire au service de la réalisation des Objectifs du Millénaire pour le Développement (ODM) et permettre l’atteinte et la réalisation de soi, où chaque individu doit être capable de se mouvoir dans des espaces économiques et sociaux.
</p>
<h2>•	Notre mission</h2>
<p>Conforter par une philosophie qui a forgé au fil du temps notre vision, ce qui nous anime chaque jour
c’est notre travail qui est le premier à donner du sens à chacun avec toutes les valeurs qui l’animent, en mettant notre engagement au service de tous les sportifs, clubs de sports et académies ainsi qu’à tous les corps intermédiaires, placés au centre de notre stratégie, pour recevoir et profiter de l’excellence en héritage au cœur de nos actions et répondre à leurs besoins, tout en repoussant encore plus loin les limites de l’échec pour concourir vers la réussite professionnelle à travers tout le parcours sportif.

Ce positionnement nous confère avec toute l’humilité, d’être un acteur majeur et leader par notre volonté d’expérimenter ce que veut la dire la considération par le respect, l’estime et la bienveillance  de notre organisation qui s’ exprime par une solide empathie afin que chacun puisse atteindre ses objectifs avec toutes nos solutions, flexibles et modulables qui s’adaptent au cas par cas, qui jalonnent tout son parcours de vie,  tant sur la plan sportif que professionnel. 
</p>
    </div>
  )
}

export default Home